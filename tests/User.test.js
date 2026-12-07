const User = require('../src/User');

describe('User', () => {
  describe('when created with valid data', () => {
    test('should return the name when getName is called', () => {
      // Arrange
      const user = new User('John', 'john@test.com', 25);

      // Act
      const result = user.getName();

      // Assert
      expect(result).toBe('John');
    });

    test('should return the email when getEmail is called', () => {
      // Arrange
      const user = new User('John', 'john@test.com', 25);

      // Act
      const result = user.getEmail();

      // Assert
      expect(result).toBe('john@test.com');
    });

    test('should return the age when getAge is called', () => {
      // Arrange
      const user = new User('John', 'john@test.com', 25);

      // Act
      const result = user.getAge();

      // Assert
      expect(result).toBe(25);
    });

    test('should accept age zero when user is newly born', () => {
      // Arrange, Act
      const user = new User('Baby', 'baby@test.com', 0);

      // Assert
      expect(user.getAge()).toBe(0);
    });

    test('should accept age 150 when user is at maximum age', () => {
      // Arrange, Act
      const user = new User('Elder', 'elder@test.com', 150);

      // Assert
      expect(user.getAge()).toBe(150);
    });
  });

  describe('when created with invalid data', () => {
    test('should reject an empty name', () => {
      // Arrange, Act, Assert
      expect(() => new User('', 'john@test.com', 25)).toThrow('Name required');
    });

    test('should reject a whitespace-only name', () => {
      // Arrange, Act, Assert
      expect(() => new User('   ', 'john@test.com', 25)).toThrow(
        'Name required'
      );
    });

    test('should reject a non-string name', () => {
      // Arrange, Act, Assert
      expect(() => new User(null, 'john@test.com', 25)).toThrow(
        'Name required'
      );
    });

    test('should reject an invalid email when it has no at sign', () => {
      // Arrange, Act, Assert
      expect(() => new User('John', 'invalid-email', 25)).toThrow(
        'Invalid email'
      );
    });

    test('should reject an empty email', () => {
      // Arrange, Act, Assert
      expect(() => new User('John', '', 25)).toThrow('Invalid email');
    });

    test('should reject a non-string email', () => {
      // Arrange, Act, Assert
      expect(() => new User('John', null, 25)).toThrow('Invalid email');
    });

    test('should reject a negative age', () => {
      // Arrange, Act, Assert
      expect(() => new User('John', 'john@test.com', -1)).toThrow(
        'Invalid age'
      );
    });

    test('should reject an age above 150', () => {
      // Arrange, Act, Assert
      expect(() => new User('John', 'john@test.com', 151)).toThrow(
        'Invalid age'
      );
    });

    test('should reject an undefined age', () => {
      // Arrange, Act, Assert
      expect(() => new User('John', 'john@test.com', undefined)).toThrow(
        'Invalid age'
      );
    });
  });
});
