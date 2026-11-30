export function formatARS(money: number | string | undefined): string {
	money = Number(money)
	return new Intl.NumberFormat("es-AR", {
		style: "currency",
		currency: "ARS",
		minimumFractionDigits: 2,
	}).format(money);
}


// Función para obtener Mes/Año (ej: "Agosto/25")
export function formatMonthYear(localDateTime: string): string {
	if (!localDateTime) return "";

	// Extraer la parte de fecha
	const fechaParte = localDateTime.split("T")[0]; // "2025-08-29"
	const partes = fechaParte.split("-");

	if (partes.length !== 3) return localDateTime; // formato inesperado

	const [anioStr, mesStr] = partes;
	const anio = Number(anioStr);
	const mes = Number(mesStr);

	if (isNaN(anio) || isNaN(mes) || mes < 1 || mes > 12) return localDateTime;

	const meses = [
		"Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
		"Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
	];

	const mesNombre = meses[mes - 1];
	const anioCorto = anio.toString().slice(-2); // "2025" → "25"

	return `${mesNombre}/${anioCorto}`;
}


// Función para obtener dd/mm/aaaa
export function formatDayMonthYear(localDateTime: string): string {
	if (!localDateTime) return "";

	const fechaParte = localDateTime.split("T")[0]; 
	const [anio, mes, dia] = fechaParte.split("-");

	if (!anio || !mes || !dia) return localDateTime; 

	return `${dia}/${mes}/${anio}`;
}



export const formatDate = (dateString?: string) => {
    if (!dateString) return 'No disponible';

    try {
      let date;
      if (dateString.includes('-')) {
        date = new Date(dateString + 'T00:00:00');
      } else {
        date = new Date(dateString);
      }

      if (isNaN(date.getTime())) {
        return dateString;
      }

      return date.toLocaleDateString('es-AR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    } catch (error) {
      return dateString;
    }
  };


// Ejemplo base: "15 de enero de 2024, 10:35"
export function formatDateTime(dateString: string): string {
	try {
	  const date = new Date(dateString);
  
	  if (isNaN(date.getTime())) {
		return dateString; 
	  }
  
	  const options: Intl.DateTimeFormatOptions = {
		day: "2-digit",
		month: "long",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		hour12: false,
	  };
  
	  const formatted = new Intl.DateTimeFormat("es-ES", options).format(date);
  
	  return formatted.replace(",", " a las") + "h";
	} catch {
	  return dateString;
	}
  }

  //2026-10-02 10:35
  export function formatDateTime2(dateString: string): string {
	try {
	  const date = new Date(dateString);
  
	  if (isNaN(date.getTime())) {
		return dateString;
	  }
  
	  const options: Intl.DateTimeFormatOptions = {
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		hour12: false,
	  };
  
	  const formatted = new Intl.DateTimeFormat("sv-SE", options).format(date);
  
	  return formatted.replace(" ", "  ");
	} catch {
	  return dateString;
	}
  }
  


export function obtenerIniciales(departamento: string): string {

	const palabras = departamento.split(' ');

	if (palabras.length === 1) {
		return palabras[0].substring(0, 1).toUpperCase();
	} else {
		return palabras.map(palabra => palabra[0]).join('').toUpperCase();
	}
}



const DAYS_TRANSLATION = {
    monday: "Lunes",
    tuesday: "Martes",
    wednesday: "Miércoles",
    thursday: "Jueves",
    friday: "Viernes",
    saturday: "Sábado",
    sunday: "Domingo"
  };

export const translateDayToSpanish = (day: string) => {
  return DAYS_TRANSLATION[day.toLowerCase() as keyof typeof DAYS_TRANSLATION] || day;
};