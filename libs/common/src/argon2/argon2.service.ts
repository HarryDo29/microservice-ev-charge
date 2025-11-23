import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import argon2 from 'argon2';

@Injectable()
export class Argon2Service {
  private readonly logger = new Logger(Argon2Service.name);

  /**
   * Hash a password using Argon2id algorithm
   * @param data - Plain text password to hash (password before hashed)
   * @returns Hashed password string
   */
  async hash(data: string): Promise<string> {
    try {
      const hash = await argon2.hash(data, {
        type: argon2.argon2id, // Most secure variant
        memoryCost: 2 ** 16, // 64MB
        timeCost: 3, // Number of iterations
        parallelism: 1, // Number of threads
      });

      this.logger.debug('Password hashed successfully');
      return hash;
    } catch (error) {
      this.logger.error('Failed to hash password', error instanceof Error ? error.stack : error);
      throw new BadRequestException('Failed to hash password');
    }
  }

  /**
   * Verify a password against a hash
   * @param data - Plain text password to verify (password before hashed)
   * @param hash - Hashed password to compare against
   * @returns True if password matches, false otherwise
   */
  async verify(data: string, hash: string): Promise<boolean> {
    try {
      const isValid = await argon2.verify(hash, data);

      if (isValid) {
        this.logger.debug('Password verification successful');
      } else {
        this.logger.debug('Password verification failed - invalid credentials');
      }

      return isValid;
    } catch (error) {
      this.logger.error(
        'Error during password verification',
        error instanceof Error ? error.stack : error,
      );
      throw new BadRequestException('Password verification failed');
    }
  }
}
