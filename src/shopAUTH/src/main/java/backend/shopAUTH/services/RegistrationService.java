package backend.shopAUTH.services;

import backend.shopAUTH.entity.User;
import backend.shopAUTH.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class RegistrationService {

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private JwtService jwtService;

    private static final Logger logger = LoggerFactory.getLogger(RegistrationService.class);

    public User registerUser(String email, String name, String surname, String phoneNumber, String password) {
        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("Email уже существует");
        }
        String salt = generateSalt();
        String hashedPassword = hashPassword(password, salt);
        User user = new User();
        user.setEmail(email);
        user.setName(name);
        user.setSurname(surname);
        user.setPhoneNumber(phoneNumber);
        user.setPassword(hashedPassword);
        user.setPasswordSalt(salt);
        return userRepository.save(user);
    }

    private String generateSalt() {
        SecureRandom random = new SecureRandom();
        byte[] salt = new byte[16];
        random.nextBytes(salt);
        String result = Base64.getEncoder().encodeToString(salt);
        return result;
    }

    private String hashPassword(String password, String salt) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            md.update(Base64.getDecoder().decode(salt));
            byte[] hashedPassword = md.digest(password.getBytes());
            return Base64.getEncoder().encodeToString(hashedPassword);
        } catch (Exception e) {
            throw new RuntimeException("Ошибка хеширования", e);
        }
    }

    public String recoverPassword(String email) {
        if (!userRepository.existsByEmail(email)) {
            throw new RuntimeException("Пользователь с таким email не найден");
        }

        String newPassword = generateRandomPassword();

        String salt = generateSalt();
        String hashedPassword = hashPassword(newPassword, salt);
        User user = userRepository.findByEmail(email).orElseThrow();
        user.setPassword(hashedPassword);
        user.setPasswordSalt(salt);
        userRepository.save(user);
        logger.info("Новый пароль для {}: {}", email, newPassword);
        return "Новый пароль отправлен на email";
    }

    private String generateRandomPassword() {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        SecureRandom random = new SecureRandom();
        StringBuilder password = new StringBuilder();
        for (int i = 0; i < 8; i++) {
            password.append(chars.charAt(random.nextInt(chars.length())));
        }
        return password.toString();
    }

    public String authenticateUser(String email, String password) {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("Пользователь не найден"));
        
        String hashedPassword = hashPassword(password, user.getPasswordSalt());
        if (!hashedPassword.equals(user.getPassword())) {
            throw new RuntimeException("Неверный пароль");
        }
        return jwtService.generateToken(user.getId(), user.getEmail());
    }

    public String validateToken(String token) {
        if (token == null || token.isEmpty()) {
            throw new RuntimeException("Токен не предоставлен");
        }
        
        try {
            String userId = jwtService.validateTokenAndGetUserId(token);
            if (!userRepository.existsById(userId)) {
                throw new RuntimeException("Пользователь не найден");
            }
            
            return userId;
        } catch (Exception e) {
            throw new RuntimeException("Ошибка валидации токена: " + e.getMessage());
        }
    }

    public void changePassword(String userId, String oldPassword, String newPassword) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Пользователь не найден"));
        
        String hashedOldPassword = hashPassword(oldPassword, user.getPasswordSalt());
        if (!hashedOldPassword.equals(user.getPassword())) {
            throw new RuntimeException("Неверный старый пароль");
        }
        
        String newSalt = generateSalt();
        String hashedNewPassword = hashPassword(newPassword, newSalt);
        user.setPassword(hashedNewPassword);
        user.setPasswordSalt(newSalt);
        userRepository.save(user);
    }
}
