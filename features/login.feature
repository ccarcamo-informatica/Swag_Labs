# language: es
Característica: Inicio de sesión de usuario

  Regla: Ingreso a Sistema Valido (Perfil 1)
    Antecedentes:
      Dado que el usuario navega a la página de inicio de sesión
      Cuando inicia sesión con el perfil "1"

    @smoke @todos
    Escenario: Inicio de sesión exitoso con credenciales válidas
      Entonces debería acceder al panel principal
