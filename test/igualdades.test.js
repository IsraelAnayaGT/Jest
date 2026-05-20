test("Comparando valores primitivos con tobe", () => {
  expect(5).toBe(5);
  expect("Hola").toBe("Hola");
});

test("Comparando objetos con toequal", () => {
  const obj1 = { nombre: "Juan", edad: 30 };
  const obj2 = { nombre: "Juan", edad: 30 };
  expect(obj1).toEqual(obj2);
});

test("Negación con not", () => {
  expect(5).not.toBe(10);
  expect("Hola").not.toBe("Adiós");
});
