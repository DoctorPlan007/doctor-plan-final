// Formatea el RUT (Ej: 12.345.678-9) mientras el usuario escribe
export const formatRut = (rut: string): string => {
  let cleanRut = rut.replace(/[^0-9kK]/g, '').toUpperCase();
  if (cleanRut.length === 0) return '';
  
  // Si el RUT es muy corto, no formatear aún
  if (cleanRut.length <= 1) return cleanRut;

  const dv = cleanRut.slice(-1);
  const body = cleanRut.slice(0, -1);
  
  let formattedBody = '';
  let j = 0;
  for (let i = body.length - 1; i >= 0; i--) {
    formattedBody = body.charAt(i) + formattedBody;
    j++;
    if (j % 3 === 0 && i !== 0) {
      formattedBody = '.' + formattedBody;
    }
  }
  return formattedBody + '-' + dv;
};

// Valida el RUT usando el algoritmo del Módulo 11
export const isValidRut = (rut: string): boolean => {
  if (!rut) return false;
  
  // Limpiar el RUT de puntos y guión
  const cleanRut = rut.replace(/[^0-9kK]/g, '').toUpperCase();
  
  // Verificar longitud mínima (ej: 1.111.111-1 son 8 caracteres)
  if (cleanRut.length < 8) return false;

  const body = cleanRut.slice(0, -1);
  const dv = cleanRut.slice(-1);
  
  // Validar que el cuerpo sea numérico
  if (!/^[0-9]+$/.test(body)) return false;

  let suma = 0;
  let multiplicador = 2;

  for (let i = body.length - 1; i >= 0; i--) {
    suma += parseInt(body.charAt(i)) * multiplicador;
    multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
  }

  const resto = suma % 11;
  const dvCalculado = 11 - resto;
  
  let dvEsperado = '';
  if (dvCalculado === 11) dvEsperado = '0';
  else if (dvCalculado === 10) dvEsperado = 'K';
  else dvEsperado = dvCalculado.toString();

  return dv === dvEsperado;
};

// Valida si tiene suficientes dígitos para ser un teléfono chileno válido
export const isValidPhone = (phone: string): boolean => {
  const digits = phone.replace(/[^0-9]/g, '');
  return digits.length >= 8;
};

// Validación de Email básica
export const isValidEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};
