import { Test, TestingModule } from '@nestjs/testing';
import { HttpStatus } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { ZodValidationPipe } from '@/common/pipes/zod-validation.pipe';

describe('AuthController', () => {
  let controller: AuthController;
  let authService: AuthService;

  const mockRegisterResponse = {
    user: { id: 1, name: 'Test User', email: 'test@example.com' },
    access_token: 'mock_jwt_token',
    refresh_token: 'mock_refresh_token',
  };

  const mockLoginResponse = {
    user: { id: 1, name: 'Test User', email: 'test@example.com' },
    access_token: 'mock_jwt_token',
    refresh_token: 'mock_refresh_token',
  };

  const mockProfileResponse = {
    user: { id: 1, name: 'Test User', email: 'test@example.com' },
  };

  const mockResponse = () => {
    const res: any = {};
    res.cookie = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            register: jest.fn().mockResolvedValue(mockRegisterResponse),
            login: jest.fn().mockResolvedValue(mockLoginResponse),
            getProfile: jest.fn().mockResolvedValue(mockProfileResponse),
          },
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    authService = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
    expect(ZodValidationPipe).toBeDefined();
  });

  describe('register', () => {
    const registerDto = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
    };

    it('should register a new user', async () => {
      const res = mockResponse();
      await controller.register(registerDto, res);

      expect(authService.register).toHaveBeenCalledWith(registerDto);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          status: HttpStatus.OK,
          data: mockRegisterResponse.user,
        }),
      );
    });
  });

  describe('login', () => {
    const loginDto = {
      email: 'test@example.com',
      password: 'password123',
    };

    it('should login a user', async () => {
      const res = mockResponse();
      await controller.login(loginDto, res);

      expect(authService.login).toHaveBeenCalledWith(loginDto);
      expect(res.cookie).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          status: HttpStatus.OK,
          data: expect.objectContaining({
            access_token: mockLoginResponse.access_token,
          }),
        }),
      );
    });
  });

  describe('getProfile', () => {
    const mockRequest = {
      user: { userId: 1 },
    };

    it('should get user profile', async () => {
      const res = mockResponse();
      await controller.getProfile(mockRequest, res);

      expect(authService.getProfile).toHaveBeenCalledWith(
        mockRequest.user.userId,
      );
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          status: HttpStatus.OK,
          data: mockProfileResponse,
        }),
      );
    });
  });
});
