import { ValidatorDomainException } from '../shared/exceptions/validator-domain.exception';
import { User } from './user.entity';

describe('Domain > Entities > User', () => {
  describe('create', () => {
    it('should create a user with valid email and password', () => {
      const anEmail = 'john.doe@example.com';
      const aPassword = 'SecurePass!2023';

      const anUser = User.create({
        email: anEmail,
        password: aPassword,
      });
      expect(anUser).toBeInstanceOf(User);
      expect(anUser.getEmail()).toBe(anEmail);
      expect(anUser.getPassword()).not.toBe(aPassword);
      expect(anUser.comparePassword(aPassword)).toBe(true);
      expect(anUser.getId()).toBeDefined();
      expect(anUser.getId()).toHaveLength(36);
      expect(anUser.getCreatedAt()).toBeInstanceOf(Date);
      expect(anUser.getUpdatedAt()).toBeInstanceOf(Date);
    });

    it('should throw an error if email is invalid', () => {
      const anEmail = 'invalid-email';
      const aPassword = 'SecurePass!2023';

      const anError = () => {
        User.create({
          email: anEmail,
          password: aPassword,
        });
      };

      expect(anError).toThrow(ValidatorDomainException);
    });

    it('should throw an error if password is invalid', () => {
      const anEmail = 'john.doe@example.com';
      const aPassword = 'weak';

      const anError = () => {
        User.create({
          email: anEmail,
          password: aPassword,
        });
      };

      expect(anError).toThrow(ValidatorDomainException);
    });
  });

  describe('comparePassword', () => {
    it('should return true for correct password', () => {
      const anEmail = 'john.doe@example.com';
      const aPassword = 'SecurePass!2023';

      const anUser = User.create({
        email: anEmail,
        password: aPassword,
      });

      expect(anUser.comparePassword(aPassword)).toBe(true);
    });

    it('should return false for incorrect password', () => {
      const anEmail = 'john.doe@example.com';
      const aPassword = 'SecurePass!2023';
      const anIncorrectPassword = 'WrongPass!2023';

      const anUser = User.create({
        email: anEmail,
        password: aPassword,
      });

      expect(anUser.comparePassword(anIncorrectPassword)).toBe(false);
    });
  });
});
