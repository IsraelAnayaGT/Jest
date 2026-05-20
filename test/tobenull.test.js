function buscarUsuario(id){
    if(id > 100){
        return null;
    }
    return{nombre: "Alice"}
}

test('buscarUsuario devuelve null para id mayor a 100', () => {
  expect(buscarUsuario(200)).toBeNull();
})