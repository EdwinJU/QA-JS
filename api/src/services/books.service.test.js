const { generateManyBook } = require('../fakes/book.fake');
const BooksService = require('./books.service');

describe('Test for BooksService', () => {
  let service;
  let mockMongoDB;

  beforeEach(() => {
    mockMongoDB = {
      getAll: jest.fn(),
    };
    service = new BooksService();
    service.mongoDB = mockMongoDB;
  });

  describe('test for getBooks', () => {
    test('should return a list book', async () => {
      // Arrange
      const fakeBooks = generateManyBook(20);
      mockMongoDB.getAll.mockResolvedValue(fakeBooks);
      // Act
      const books = await service.getBooks({});
      // Assert
      expect(books.length).toEqual(fakeBooks.length);
      expect(mockMongoDB.getAll).toHaveBeenCalledWith('books', {});
    });

    test('should return a list book', async () => {
      // Arrange
      const fakeBooks = generateManyBook(4);
      mockMongoDB.getAll.mockResolvedValue(fakeBooks);
      // Act
      const books = await service.getBooks({});
      // Assert
      expect(books[0].name).toEqual(fakeBooks[0].name);
    });
  });
});
