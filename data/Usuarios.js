// data/usuarios.js
const usuarios = [
    { username: 'javier', password: 'contraseña1' },
    { username: 'ruiz', password: 'contraseña2' },
    // Agrega más usuarios según sea necesario
  ];
  
  export function getUsuarioByUsername(username) {
    return usuarios.find((user) => user.username === username);
  }
  