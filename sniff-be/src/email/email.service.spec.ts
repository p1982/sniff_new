import { Test, TestingModule } from '@nestjs/testing';
import { MailerService } from '@nestjs-modules/mailer';
import { EmailService } from './email.service';
import { ConfigService } from '@nestjs/config';

describe('EmailService', () => {
  let emailService: EmailService;
  let mailerService: MailerService;

  const mockMailerService = {
    sendMail: jest.fn(),
  };

  const mockConfigService = {
    get: jest.fn((key: string) => {
      if (key === 'URL') {
        return 'http://localhost:3000';
      }
      return null;
    }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EmailService,
        { provide: MailerService, useValue: mockMailerService },
        { provide: ConfigService, useValue: mockConfigService },
      ],
    }).compile();

    emailService = module.get<EmailService>(EmailService);
    mailerService = module.get<MailerService>(MailerService);

    jest.clearAllMocks();
  });

  describe('sendEmailConfirmation', () => {
    it('should send email confirmation successfully', async () => {
      const email = 'test@example.com';
      const token = 'test-token';

      jest.spyOn(mailerService, 'sendMail').mockResolvedValueOnce(undefined);

      await emailService.sendEmailConfirmation(email, token);

      expect(mockConfigService.get).toHaveBeenCalledWith('URL');
      expect(mailerService.sendMail).toHaveBeenCalledWith({
        to: email,
        subject: 'Підтвердження вашої email адреси',
        template: './confirmation',
        context: {
          confirmationUrl:
            'http://localhost:3000/confirm-email?token=test-token',
        },
      });
    });

    it('should log and throw an error if email sending fails', async () => {
      const email = 'test@example.com';
      const token = 'test-token';

      jest
        .spyOn(mailerService, 'sendMail')
        .mockRejectedValueOnce(new Error('Email error'));

      await expect(
        emailService.sendEmailConfirmation(email, token),
      ).rejects.toThrow('Email error');

      expect(mockConfigService.get).toHaveBeenCalledWith('URL');
      expect(mailerService.sendMail).toHaveBeenCalledWith({
        to: email,
        subject: 'Підтвердження вашої email адреси',
        template: './confirmation',
        context: {
          confirmationUrl:
            'http://localhost:3000/confirm-email?token=test-token',
        },
      });
    });
  });

  describe('sendTestEmail', () => {
    it('should send a test email successfully', async () => {
      const to = 'test@example.com';

      jest.spyOn(mailerService, 'sendMail').mockResolvedValueOnce(undefined);

      await emailService.sendTestEmail(to);

      expect(mailerService.sendMail).toHaveBeenCalledWith({
        to,
        subject: 'Тестовое письмо',
        text: 'Это тестовое письмо от NestJS.',
      });
    });

    it('should log and throw an error if test email sending fails', async () => {
      const to = 'test@example.com';

      jest
        .spyOn(mailerService, 'sendMail')
        .mockRejectedValueOnce(new Error('Test email error'));

      await expect(emailService.sendTestEmail(to)).rejects.toThrow(
        'Test email error',
      );

      expect(mailerService.sendMail).toHaveBeenCalledWith({
        to,
        subject: 'Тестовое письмо',
        text: 'Это тестовое письмо от NestJS.',
      });
    });
  });
});
