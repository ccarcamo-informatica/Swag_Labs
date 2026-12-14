# language: es
Característica: Compra de productos en Swag Labs

  Regla: Compras con usuario estándar (Perfil 1)

    Antecedentes:
      Dado que el usuario navega a la página de inicio de sesión
      Cuando inicia sesión con el perfil "1"
      Entonces debería acceder al panel principal

    @smoke @todos @compra
    Escenario: Completar la compra de un producto exitosamente
      Cuando agrega el producto "Sauce Labs Backpack" al carrito
      Y navega al carrito de compras
      Y procede al pago completando sus datos "Usuario Test", "Test" y "5290000"
      Y finaliza la orden de compra
      Entonces debería ver el mensaje de confirmación "Thank you for your order!"

    @compra @regresion
    Escenario: Comprar todos los productos listados en un archivo JSON
      Cuando agrega todos los productos del archivo "data/productos.json" al carrito
      Y navega al carrito de compras
      Y procede al pago completando sus datos "Usuario Test", "Test" y "5290000"
      Y finaliza la orden de compra
      Entonces debería ver el mensaje de confirmación "Thank you for your order!"

  Regla: Ordenar productos con usuario secundario (Perfil 2)

    Antecedentes:
      Dado que el usuario navega a la página de inicio de sesión
      Cuando inicia sesión con el perfil "2"
      Entonces debería acceder al panel principal

    @regresion
    Escenario: Ordenar productos por precio de menor a mayor
      Cuando selecciona el ordenamiento "Price (low to high)"
      Entonces los productos deberían mostrarse ordenados por precio ascendente
