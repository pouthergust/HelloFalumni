import { equalTo, get, orderByChild, push, query, ref, set } from 'firebase/database';
import { Class } from '../models/forms/Class';
import { Period } from '../models/forms/Period';
import { Room } from '../models/forms/Room';
import { Student } from '../models/forms/Student';
import { auth, database } from './firebase';

type EntityPath = 'classes' | 'periods' | 'rooms' | 'students';

type BaseEntity = {
  id?: string;
  adminId?: string;
  name?: string;
};

const sortByName = <T extends BaseEntity>(items: T[]) =>
  [...items].sort((first, second) => (first.name || '').localeCompare(second.name || ''));

function ensureUserId() {
  const userId = auth.currentUser?.uid;

  if (!userId) {
    throw new Error('Usuário não autenticado.');
  }

  return userId;
}

async function listEntities<T extends BaseEntity>(path: EntityPath): Promise<T[]> {
  const userId = ensureUserId();
  const entitiesRef = query(ref(database, path), orderByChild('adminId'), equalTo(userId));
  const snapshot = await get(entitiesRef);

  if (!snapshot.exists()) {
    return [];
  }

  const values = snapshot.val() as Record<string, Omit<T, 'id'>>;
  const entities = Object.entries(values).map(([id, value]) => ({
    ...value,
    id,
  })) as T[];

  return sortByName(entities);
}

async function getEntityById<T extends BaseEntity>(path: EntityPath, id: string): Promise<T | null> {
  const snapshot = await get(ref(database, `${path}/${id}`));

  if (!snapshot.exists()) {
    return null;
  }

  return {
    ...(snapshot.val() as Omit<T, 'id'>),
    id,
  } as T;
}

async function saveEntity<T extends BaseEntity>(path: EntityPath, entity: T): Promise<string> {
  const userId = ensureUserId();
  const entityId = entity.id || push(ref(database, path)).key;

  if (!entityId) {
    throw new Error('Não foi possível gerar um identificador para o registro.');
  }

  await set(ref(database, `${path}/${entityId}`), {
    ...entity,
    id: entityId,
    adminId: userId,
  });

  return entityId;
}

const saveClass = (course: Class) => saveEntity<Class>('classes', course);
const listClasses = () => listEntities<Class>('classes');
const getClassById = (id: string) => getEntityById<Class>('classes', id);

const savePeriod = (period: Period) => saveEntity<Period>('periods', period);
const listPeriods = () => listEntities<Period>('periods');
const getPeriodById = (id: string) => getEntityById<Period>('periods', id);

const saveRoom = (room: Room) => saveEntity<Room>('rooms', room);
const listRooms = () => listEntities<Room>('rooms');
const getRoomById = (id: string) => getEntityById<Room>('rooms', id);

const saveStudent = (student: Student) => saveEntity<Student>('students', student);
const listStudents = () => listEntities<Student>('students');
const getStudentById = (id: string) => getEntityById<Student>('students', id);

export {
  getClassById,
  getPeriodById,
  getRoomById,
  getStudentById,
  listClasses,
  listPeriods,
  listRooms,
  listStudents,
  saveClass,
  savePeriod,
  saveRoom,
  saveStudent,
};
