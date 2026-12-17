package backend.shopAUTH.grpc;

import backend.shopAUTH.entity.User;
import backend.shopAUTH.services.RegistrationService;
import backend.shopAUTH.AuthProto.RegisterRequest;
import backend.shopAUTH.AuthProto.RegisterReply;
import backend.shopAUTH.AuthProto.RecoverPasswordRequest;
import backend.shopAUTH.AuthProto.RecoverPasswordReply;
import backend.shopAUTH.AuthProto.LoginRequest;
import backend.shopAUTH.AuthProto.LoginReply;
import backend.shopAUTH.AuthProto.ValidateTokenRequest;
import backend.shopAUTH.AuthProto.ValidateTokenReply;
import backend.shopAUTH.AuthProto.ChangePasswordRequest;
import backend.shopAUTH.AuthProto.ChangePasswordReply;
import backend.shopAUTH.AuthServiceGrpc.AuthServiceImplBase;
import io.grpc.stub.StreamObserver;
import net.devh.boot.grpc.server.service.GrpcService;
import org.springframework.beans.factory.annotation.Autowired;

@GrpcService
public class AuthGrpcService extends AuthServiceImplBase {

    @Autowired
    private RegistrationService registrationService;

    @Override
    public void registerUser(RegisterRequest request, StreamObserver<RegisterReply> responseObserver) {
        try {
            User user = registrationService.registerUser(
                request.getEmail(),
                request.getName(),
                request.getSurname(),
                request.getPhoneNumber(),
                request.getPassword()
            );
            
            RegisterReply reply = RegisterReply.newBuilder()
                .setMessage("Пользователь успешно зарегистрирован")
                .build();
            
            responseObserver.onNext(reply);
            responseObserver.onCompleted();
        } catch (Exception e) {
            RegisterReply reply = RegisterReply.newBuilder()
                .setMessage(e.getMessage())
                .build();
            
            responseObserver.onNext(reply);
            responseObserver.onCompleted();
        }
    }

    @Override
    public void recoverPassword(RecoverPasswordRequest request, StreamObserver<RecoverPasswordReply> responseObserver) {
        try {
            String message = registrationService.recoverPassword(request.getEmail());
            
            RecoverPasswordReply reply = RecoverPasswordReply.newBuilder()
                .setMessage(message)
                .build();
            
            responseObserver.onNext(reply);
            responseObserver.onCompleted();
        } catch (Exception e) {
            RecoverPasswordReply reply = RecoverPasswordReply.newBuilder()
                .setMessage("Ошибка восстановления пароля: " + e.getMessage())
                .build();
            
            responseObserver.onNext(reply);
            responseObserver.onCompleted();
        }
    }

    @Override
    public void loginUser(LoginRequest request, StreamObserver<LoginReply> responseObserver) {
        try {
            String token = registrationService.authenticateUser(request.getEmail(), request.getPassword());
            
            LoginReply reply = LoginReply.newBuilder()
                .setMessage("Аутентификация успешна")
                .setToken(token)
                .build();
            
            responseObserver.onNext(reply);
            responseObserver.onCompleted();
        } catch (Exception e) {
            LoginReply reply = LoginReply.newBuilder()
                .setMessage("Ошибка аутентификации: " + e.getMessage())
                .setToken("")
                .build();
            
            responseObserver.onNext(reply);
            responseObserver.onCompleted();
        }
    }

    @Override
    public void validateToken(ValidateTokenRequest request, StreamObserver<ValidateTokenReply> responseObserver) {
        try {
            String userId = registrationService.validateToken(request.getToken());
            
            ValidateTokenReply reply = ValidateTokenReply.newBuilder()
                .setMessage("Токен валиден")
                .setUserId(userId)
                .build();
            
            responseObserver.onNext(reply);
            responseObserver.onCompleted();
        } catch (Exception e) {
            ValidateTokenReply reply = ValidateTokenReply.newBuilder()
                .setMessage("Токен невалиден: " + e.getMessage())
                .setUserId("")
                .build();
            
            responseObserver.onNext(reply);
            responseObserver.onCompleted();
        }
    }

    @Override
    public void changePassword(ChangePasswordRequest request, StreamObserver<ChangePasswordReply> responseObserver) {
        try {
            registrationService.changePassword(request.getUserId(), request.getOldPassword(), request.getNewPassword());
            
            ChangePasswordReply reply = ChangePasswordReply.newBuilder()
                .setMessage("Пароль успешно изменен")
                .build();
            
            responseObserver.onNext(reply);
            responseObserver.onCompleted();
        } catch (Exception e) {
            ChangePasswordReply reply = ChangePasswordReply.newBuilder()
                .setMessage("Ошибка смены пароля: " + e.getMessage())
                .build();
            
            responseObserver.onNext(reply);
            responseObserver.onCompleted();
        }
    }
}
