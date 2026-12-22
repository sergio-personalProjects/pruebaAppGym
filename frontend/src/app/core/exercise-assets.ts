import { MuscleGroup } from '../models/models';

export interface ExerciseAsset {
  image: string;
  muscleGroup: MuscleGroup;
  primary: string;
  secondary: string[];
}

/**
 * Recursos anatómicos específicos de cada ejercicio.
 *
 * IMPORTANTE:
 * La clave corresponde al ID REAL del ejercicio en MariaDB.
 *
 * La correspondencia de las imágenes es:
 *
 * ID 1  → exercise-01.webp
 * ID 2  → exercise-02.webp
 * ID 3  → exercise-03.webp
 * ...
 * ID 30 → exercise-30.webp
 *
 * Es decir, el ID del ejercicio coincide directamente
 * con el número de su ilustración.
 */
export const EXERCISE_ASSETS: Record<number, ExerciseAsset> = {

  // ============================================================
  // PECHO
  // ============================================================

  1: {
    image: 'assets/exercises/exercise-01.webp',
    muscleGroup: 'pecho',
    primary: 'Pectoral mayor',
    secondary: [
      'Deltoides anterior',
      'Tríceps braquial'
    ]
  },

  2: {
    image: 'assets/exercises/exercise-02.webp',
    muscleGroup: 'pecho',
    primary: 'Pectoral mayor (porción superior)',
    secondary: [
      'Deltoides anterior',
      'Tríceps braquial'
    ]
  },

  3: {
    image: 'assets/exercises/exercise-03.webp',
    muscleGroup: 'pecho',
    primary: 'Pectoral mayor',
    secondary: [
      'Deltoides anterior',
      'Serrato anterior'
    ]
  },

  4: {
    image: 'assets/exercises/exercise-04.webp',
    muscleGroup: 'pecho',
    primary: 'Pectoral mayor',
    secondary: [
      'Tríceps braquial',
      'Deltoides anterior'
    ]
  },

  5: {
    image: 'assets/exercises/exercise-05.webp',
    muscleGroup: 'pecho',
    primary: 'Pectoral mayor',
    secondary: [
      'Deltoides anterior',
      'Serrato anterior'
    ]
  },

  1929: {
    image: 'assets/exercises/exercise-1929-pressPlanoMancuernas.jpeg',
    muscleGroup: 'pecho',
    primary: 'Pectoral mayor',
    secondary: []
  },

  1930: {
    image: 'assets/exercises/exercise-1930-pressPlanoMaquina.jpeg',
    muscleGroup: 'pecho',
    primary: 'Recto abdominal',//pendiente
    secondary: []
  },

  // ============================================================
  // HOMBRO
  // ============================================================

  6: {
    image: 'assets/exercises/exercise-06.webp',
    muscleGroup: 'hombro',
    primary: 'Deltoides anterior',
    secondary: [
      'Deltoides lateral',
      'Tríceps braquial'
    ]
  },

  7: {
    image: 'assets/exercises/exercise-07.webp',
    muscleGroup: 'hombro',
    primary: 'Deltoides anterior',
    secondary: [
      'Deltoides lateral',
      'Tríceps braquial'
    ]
  },

  8: {
    image: 'assets/exercises/exercise-08.webp',
    muscleGroup: 'hombro',
    primary: 'Deltoides lateral',
    secondary: [
      'Deltoides anterior',
      'Trapecio'
    ]
  },

  9: {
    image: 'assets/exercises/exercise-09.webp',
    muscleGroup: 'hombro',
    primary: 'Deltoides anterior',
    secondary: [
      'Deltoides lateral',
      'Trapecio'
    ]
  },

  10: {
    image: 'assets/exercises/exercise-10.webp',
    muscleGroup: 'hombro',
    primary: 'Deltoides posterior',
    secondary: [
      'Trapecio',
      'Romboides'
    ]
  },

  1936: {
    image: 'assets/exercises/exercise-1936-pressHombroMaquina.jpeg',
    muscleGroup: 'hombro',
    primary: 'Deltoides posterior', //Pendiente
    secondary: [ //Pendiente
      'Trapecio',
      'Romboides'
    ]
  },

  1937: {
    image: 'assets/exercises/exercise-1937-encogimientoHombros.jpeg',
    muscleGroup: 'hombro',
    primary: 'Deltoides posterior', //Pendiente
    secondary: [//Pendiente
      'Trapecio',
      'Romboides'
    ]
  },




  // ============================================================
  // ESPALDA
  // ============================================================

  11: {
    image: 'assets/exercises/exercise-11.webp',
    muscleGroup: 'espalda',
    primary: 'Dorsal ancho',
    secondary: [
      'Bíceps braquial',
      'Trapecio',
      'Romboides'
    ]
  },

  12: {
    image: 'assets/exercises/exercise-12.webp',
    muscleGroup: 'espalda',
    primary: 'Dorsal ancho',
    secondary: [
      'Bíceps braquial',
      'Redondo mayor'
    ]
  },

  13: {
    image: 'assets/exercises/exercise-13.webp',
    muscleGroup: 'espalda',
    primary: 'Dorsal ancho',
    secondary: [
      'Trapecio',
      'Romboides',
      'Bíceps braquial'
    ]
  },

  14: {
    image: 'assets/exercises/exercise-14.webp',
    muscleGroup: 'espalda',
    primary: 'Dorsal ancho',
    secondary: [
      'Romboides',
      'Trapecio',
      'Bíceps braquial'
    ]
  },

  15: {
    image: 'assets/exercises/exercise-15.webp',
    muscleGroup: 'espalda',
    primary: 'Dorsal ancho',
    secondary: [
      'Serrato anterior',
      'Redondo mayor'
    ]
  },

  1943: {
    image: 'assets/exercises/exercise-11.webp',
    muscleGroup: 'espalda',
    primary: 'Dorsal ancho',
    secondary: [
      'Bíceps braquial',
      'Trapecio',
      'Romboides'
    ]
  },

  1944: {
    image: 'assets/exercises/exercise-1944-remoMaquina.jpeg',
    muscleGroup: 'espalda',
    primary: 'Dorsal ancho', //pendiente
    secondary: [//pendiente
      'Serrato anterior',
      'Redondo mayor'
    ]
  },

  1945: {
    image: 'assets/exercises/exercise-10.webp',
    muscleGroup: 'espalda',
    primary: 'Dorsal ancho',//pendiente
    secondary: [//pendiente
      'Serrato anterior',
      'Redondo mayor'
    ]
  },

  1946: {
    image: 'assets/exercises/exercise-1946-hiperextensionEspaldaBaja.jpeg',
    muscleGroup: 'espalda',
    primary: 'Dorsal ancho',//pendiente
    secondary: [//pendiente
      'Serrato anterior',
      'Redondo mayor'
    ]
  },





  // ============================================================
  // PIERNA
  // ============================================================

  16: {
    image: 'assets/exercises/exercise-16.webp',
    muscleGroup: 'pierna',
    primary: 'Cuádriceps',
    secondary: [
      'Glúteos',
      'Isquiotibiales',
      'Aductores'
    ]
  },

  17: {
    image: 'assets/exercises/exercise-17.webp',
    muscleGroup: 'pierna',
    primary: 'Cuádriceps',
    secondary: [
      'Glúteos',
      'Isquiotibiales'
    ]
  },

  18: {
    image: 'assets/exercises/exercise-18.webp',
    muscleGroup: 'pierna',
    primary: 'Isquiotibiales',
    secondary: [
      'Glúteos',
      'Erectores espinales'
    ]
  },

  19: {
    image: 'assets/exercises/exercise-19.webp',
    muscleGroup: 'pierna',
    primary: 'Cuádriceps',
    secondary: [
      'Vasto medial',
      'Vasto lateral'
    ]
  },

  20: {
    image: 'assets/exercises/exercise-20.webp',
    muscleGroup: 'pierna',
    primary: 'Isquiotibiales',
    secondary: [
      'Bíceps femoral',
      'Semitendinoso',
      'Semimembranoso'
    ]
  },

  21: {
    image: 'assets/exercises/exercise-21.webp',
    muscleGroup: 'pierna',
    primary: 'Gemelos (gastrocnemio)',
    secondary: [
      'Sóleo'
    ]
  },

  1953: {
    image: 'assets/exercises/exercise-1953-abduccionMaquina.jpeg',
    muscleGroup: 'pierna',
    primary: 'Gemelos (gastrocnemio)', //PENDIENTE
    secondary: [//PENDIENTE
      'Sóleo'
    ]
  },

  1954: {
    image: 'assets/exercises/exercise-1954-adduccionMaquina.jpeg',
    muscleGroup: 'pierna',
    primary: 'Gemelos (gastrocnemio)',//PENDIENTE
    secondary: [//PENDIENTE
      'Sóleo'
    ]
  },

  1955: {
    image: 'assets/exercises/exercise-1955-zancadasMancuernas.jpeg',
    muscleGroup: 'pierna',
    primary: 'Gemelos (gastrocnemio)',//PENDIENTE
    secondary: [//PENDIENTE
      'Sóleo'
    ]
  },

  1956: {
    image: 'assets/exercises/exercise-1956-sentadillaBulgara.jpeg',
    muscleGroup: 'pierna',
    primary: 'Gemelos (gastrocnemio)',//PENDIENTE
    secondary: [//PENDIENTE
      'Sóleo'
    ]
  },

  1957: {
    image: 'assets/exercises/exercise-1957-hipThrust.jpeg',
    muscleGroup: 'pierna',
    primary: 'Gemelos (gastrocnemio)',//PENDIENTE
    secondary: [//PENDIENTE
      'Sóleo'
    ]
  },

  // ============================================================
  // BÍCEPS
  // ============================================================

  22: {
    image: 'assets/exercises/exercise-22.webp',
    muscleGroup: 'biceps',
    primary: 'Bíceps braquial',
    secondary: [
      'Braquial',
      'Braquiorradial'
    ]
  },

  23: {
    image: 'assets/exercises/exercise-23.webp',
    muscleGroup: 'biceps',
    primary: 'Bíceps braquial',
    secondary: [
      'Braquial',
      'Braquiorradial'
    ]
  },

  24: {
    image: 'assets/exercises/exercise-24.webp',
    muscleGroup: 'biceps',
    primary: 'Braquial',
    secondary: [
      'Bíceps braquial',
      'Braquiorradial'
    ]
  },

  25: {
    image: 'assets/exercises/exercise-25.webp',
    muscleGroup: 'biceps',
    primary: 'Bíceps braquial',
    secondary: [
      'Braquial',
      'Braquiorradial'
    ]
  },

  // ============================================================
  // TRÍCEPS
  // ============================================================

  26: {
    image: 'assets/exercises/exercise-26.webp',
    muscleGroup: 'triceps',
    primary: 'Tríceps braquial',
    secondary: [
      'Pectoral mayor',
      'Deltoides anterior'
    ]
  },

  27: {
    image: 'assets/exercises/exercise-27.webp',
    muscleGroup: 'triceps',
    primary: 'Tríceps braquial',
    secondary: [
      'Ancóneo',
      'Deltoides anterior'
    ]
  },

  28: {
    image: 'assets/exercises/exercise-28.webp',
    muscleGroup: 'triceps',
    primary: 'Tríceps braquial',
    secondary: [
      'Deltoides anterior'
    ]
  },

  29: {
    image: 'assets/exercises/exercise-29.webp',
    muscleGroup: 'triceps',
    primary: 'Tríceps braquial',
    secondary: [
      'Deltoides anterior',
      'Pectoral menor'
    ]
  },

  30: {
    image: 'assets/exercises/exercise-30.webp',
    muscleGroup: 'triceps',
    primary: 'Tríceps braquial',
    secondary: [
      'Ancóneo',
      'Deltoides anterior'
    ]
  },

  1967: {
      image: 'assets/exercises/exercise-1967-extensionEncimaCabezaCuerda.jpeg',
      muscleGroup: 'triceps',
      primary: 'Tríceps braquial', //Pendiente
      secondary: [//Pendiente
        'Ancóneo',
        'Deltoides anterior'
      ]
    },

  1968: {
    image: 'assets/exercises/exercise-1968-extensionEnPoleaBarra.jpeg',
    muscleGroup: 'triceps',
    primary: 'Tríceps braquial',//Pendiente
    secondary: [//Pendiente
      'Ancóneo',
      'Deltoides anterior'
    ]
  },


  // ============================================================
  // ABDOMINALES
  // ============================================================

  1969: {
    image: 'assets/exercises/exercise-1969-ruedaAbdominal.jpeg',
    muscleGroup: 'Abdominales',
    primary: 'Recto abdominal', //Pendiente
    secondary: []//Pendiente
  },

  1970: {
    image: 'assets/exercises/exercise-1970-crunchAbdominal.jpeg',
    muscleGroup: 'Abdominales',
    primary: 'Recto abdominal', //Pendiente
    secondary: []//Pendiente
  },

  1971: {
    image: 'assets/exercises/exercise-1971-crunchMaquina.jpeg',
    muscleGroup: 'Abdominales',
    primary: 'Recto abdominal',
    secondary: []
  },

  1972: {
    image: 'assets/exercises/exercise-1972-elevacionPiernasColgado.jpeg',
    muscleGroup: 'Abdominales',
    primary: 'Recto abdominal', //Pendiente
    secondary: []//Pendiente
  },

    1973: {
    image: 'assets/exercises/exercise-1973-plancha.jpeg',
    muscleGroup: 'Abdominales',
    primary: 'Recto abdominal',//Pendiente
    secondary: []//Pendiente
  },

    1975: {
    image: 'assets/exercises/exercise-1975-crunchLateral.jpeg',
    muscleGroup: 'Abdominales',
    primary: 'Recto abdominal',//Pendiente
    secondary: []//Pendiente
  },

    1976: {
    image: 'assets/exercises/exercise-1976-abdominalesInversos.jpeg',
    muscleGroup: 'Abdominales',
    primary: 'Recto abdominal',//Pendiente
    secondary: []//Pendiente
  },


};


/**
 * Devuelve los recursos anatómicos de un ejercicio.
 */
export function getExerciseAsset(
  exerciseId: number,
  exerciseName?: string,
  muscleGroup?: MuscleGroup
): ExerciseAsset | null {
  if (exerciseName && muscleGroup) {
    const image = EXERCISE_IMAGES_BY_NAME[`${muscleGroup}|${normalizeExerciseName(exerciseName)}`];
    const matchingAsset = image && Object.values(EXERCISE_ASSETS).find(asset => asset.image === image);
    if (matchingAsset) return matchingAsset;
  }
  return EXERCISE_ASSETS[exerciseId] ?? null;
}


/**
 * Devuelve únicamente la ruta de la ilustración.
 */
export function getExerciseIllustration(
  exerciseId: number
): string | null {
  return EXERCISE_ASSETS[exerciseId]?.image ?? null;
}


/**
 * Devuelve la ruta de la ilustración utilizada
 * directamente por los componentes de Angular.
 *
 * Siempre devuelve un string.
 */
export function getExerciseImage(
  exerciseId: number,
  exerciseName?: string,
  muscleGroup?: MuscleGroup
): string {
  // IDs autoincrementales pueden ser distintos entre la base local y la de
  // producción. Los ejercicios añadidos recientemente se resuelven por sus
  // datos estables antes de usar el ID.
  if (exerciseName && muscleGroup) {
    const key = `${muscleGroup}|${normalizeExerciseName(exerciseName)}`;
    const image = EXERCISE_IMAGES_BY_NAME[key];
    if (image) return image;
  }

  return EXERCISE_ASSETS[exerciseId]?.image
    ?? 'assets/exercises/exercise-01.webp';
}

function normalizeExerciseName(name: string): string {
  return name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

const EXERCISE_IMAGES_BY_NAME: Record<string, string> = {
  'pecho|press plano con mancuernas': 'assets/exercises/exercise-1929-pressPlanoMancuernas.jpeg',
  'pecho|press de pecho en maquina': 'assets/exercises/exercise-1930-pressPlanoMaquina.jpeg',
  'hombro|press hombro en maquina': 'assets/exercises/exercise-1936-pressHombroMaquina.jpeg',
  'hombro|encogimientos': 'assets/exercises/exercise-1937-encogimientoHombros.jpeg',
  'espalda|remo en maquina': 'assets/exercises/exercise-1944-remoMaquina.jpeg',
  'espalda|hiperextensiones espalda baja': 'assets/exercises/exercise-1946-hiperextensionEspaldaBaja.jpeg',
  'pierna|abduccion en maquina': 'assets/exercises/exercise-1953-abduccionMaquina.jpeg',
  'pierna|adduccion en maquina': 'assets/exercises/exercise-1954-adduccionMaquina.jpeg',
  'pierna|zancada': 'assets/exercises/exercise-1955-zancadasMancuernas.jpeg',
  'pierna|bulgaras': 'assets/exercises/exercise-1956-sentadillaBulgara.jpeg',
  'pierna|hip thrust': 'assets/exercises/exercise-1957-hipThrust.jpeg',
  'triceps|extension por encima de la cabeza con cuerda': 'assets/exercises/exercise-1967-extensionEncimaCabezaCuerda.jpeg',
  'triceps|extension de triceps en polea con barra': 'assets/exercises/exercise-1968-extensionEnPoleaBarra.jpeg',
  'Abdominales|rueda abdominal': 'assets/exercises/exercise-1969-ruedaAbdominal.jpeg',
  'Abdominales|crunch abdominal': 'assets/exercises/exercise-1970-crunchAbdominal.jpeg',
  'Abdominales|crunch en maquina': 'assets/exercises/exercise-1971-crunchMaquina.jpeg',
  'Abdominales|elevacion de piernas colgado': 'assets/exercises/exercise-1972-elevacionPiernasColgado.jpeg',
  'Abdominales|plancha': 'assets/exercises/exercise-1973-plancha.jpeg',
  'Abdominales|crunch lateral': 'assets/exercises/exercise-1975-crunchLateral.jpeg',
  'Abdominales|abdominales inversos': 'assets/exercises/exercise-1976-abdominalesInversos.jpeg'
};
