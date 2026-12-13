import Cart from '../service/Cart';
import Movie from '../domain/Movie';
import Gadget from '../domain/Gadget';

test('new card should be empty', () => {
  const cart = new Cart();

  expect(cart.items.length).toBe(0);
});

test('add movie to cart', () => {
  const cart = new Cart();
  const movie = new Movie(
    1254,
    'Мстители',
    500,
    'The Avengers',
    'IMAX',
    2012,
    'США',
    'Avengers Assemble!',
    ['фантастика', 'боевик', 'фэнтези', 'приключения'],
    137,
  );

  cart.add(movie);

  expect(cart.items[0]).toBe(movie);
});

test('should calculate total price', () => {
  const cart = new Cart();
  const movieAvengers = new Movie(
    1254,
    'Мстители',
    500,
    'The Avengers',
    'IMAX',
    2012,
    'США',
    'Avengers Assemble!',
    ['фантастика', 'боевик', 'фэнтези', 'приключения'],
    137,
  );

  const movieShining = new Movie(
    1584,
    'Сияние',
    1500,
    'The Shining',
    'IMAX',
    1980,
    'США',
    'The Horror is driving him crazy',
    ['триллер', 'драма', 'ужасы', 'детектив'],
    260,
  );

  cart.add(movieAvengers);
  cart.add(movieShining);
  
  const result = cart.getTotalPrice();

  expect(result).toBe(2000);
});

test('should calculate discount', () => {
  const cart = new Cart();
  const movie = new Movie(
    1584,
    'Сияние',
    1500,
    'The Shining',
    'IMAX',
    1980,
    'США',
    'The Horror is driving him crazy',
    ['триллер', 'драма', 'ужасы', 'детектив'],
    260,
  );

  cart.add(movie);

  const result = cart.getDiscountPrice(10);

  expect(result).toBe(1350);
});

test('remove product from cart', () => {
  const cart = new Cart();
  const movie = new Movie(
    1584,
    'Сияние',
    1500,
    'The Shining',
    'IMAX',
    1980,
    'США',
    'The Horror is driving him crazy',
    ['триллер', 'драма', 'ужасы', 'детектив'],
    260,
  );

  cart.add(movie);
  cart.removeProduct(1584);

  const result = cart.items.some(item => item.id === 1584);

  expect(result).toBe(false);
});

test('add two gadgets to cart', () => {
  const cart = new Cart();
  const gadget = new Gadget(
    464646,
    'Honor X',
    45000,
    'China',
  );
  const gadgetAnother = new Gadget(
    464646,
    'Honor X',
    45000,
    'China',
  );

  cart.add(gadget);
  cart.add(gadgetAnother);

  const result = cart.items.filter(item => item.id === 464646).length;

  expect(result).toBe(2);
});

test('add to digitalProduct to cart', () => {
  const cart = new Cart();
  const movie = new Movie(
    1584,
    'Сияние',
    1500,
    'The Shining',
    'IMAX',
    1980,
    'США',
    'The Horror is driving him crazy',
    ['триллер', 'драма', 'ужасы', 'детектив'],
    260,
  );
    const movieAnother = new Movie(
    1584,
    'Сияние',
    1500,
    'The Shining',
    'IMAX',
    1980,
    'США',
    'The Horror is driving him crazy',
    ['триллер', 'драма', 'ужасы', 'детектив'],
    260,
  );

  cart.add(movie);
  cart.add(movieAnother);

  const result = cart.items.filter(item => item.id === 1584).length;

  expect(result).toBe(1);
});

test('ignore nonexistent id', () => {
  const cart = new Cart();
  const gadget = new Gadget(
    464646,
    'Honor X',
    45000,
    'China',
  );

  cart.add(gadget);
  cart.removeProduct(999999);

  const result = cart.items.some(item => item.id === 464646);

  expect(result).toBe(true);  
});

test('decrement quantity in cart', () => {
  const cart = new Cart();
  const gadget = new Gadget(
    464646,
    'Honor X',
    45000,
    'China',    
  );
    const gadgetAnother = new Gadget(
    464646,
    'Honor X',
    45000,
    'China',    
  );

  cart.add(gadget);
  cart.add(gadgetAnother);
  cart.decrementQuantity(464646);

  expect(cart.items.length).toBe(1);
});

test('remove last item from cart', () => {
  const cart = new Cart();
  const gadget = new Gadget(
    464646,
    'Honor X',
    45000,
    'China',    
  );

  cart.add(gadget);
  cart.decrementQuantity(464646);
  
  expect(cart.items.length).toBe(0);
});

test('ignore nonexistent id in decrementQuantity', () => {
  const cart = new Cart();
  const gadget = new Gadget(
    464646,
    'Honor X',
    45000,
    'China',
  );

  cart.add(gadget);
  cart.decrementQuantity(999999);

  const result = cart.items.some(item => item.id === 464646);

  expect(result).toBe(true);  
});