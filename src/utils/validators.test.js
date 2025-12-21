import { describe, it, expect } from 'vitest';
import { isEmailValid, isPasswordStrong } from './validators';

describe('isEmailValid', () => {
    it('should return true for a valid email', () => {
        expect(isEmailValid('test@example.com')).toBe(true);
    });

    it('should return false for an invalid email', () => {
        expect(isEmailValid('invalid-email')).toBe(false);
    });
});

describe('isPasswordStrong', () => {
    it('should return true for a strong password', () => {
        expect(isPasswordStrong('StrongPass1')).toBe(true);
    });

    it('should return false if the password is too short', () => {
        expect(isPasswordStrong('Short1')).toBe(false);
    });

    it('should return false if the password lacks a number, uppercase, or lowercase letter', () => {
        expect(isPasswordStrong('weakpassword')).toBe(false);
    });
});
