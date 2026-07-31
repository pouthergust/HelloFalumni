export type Student = {
  id?: string;
  adminId?: string;
  name: string;
  rg: string;
  cpf: string;
  phone: string;
  email: string;
  cep: string;
  street: string;
  city: string;
  uf: string;
  roomId: string;
  roomName: string;
  day: string;
  classId: string;
  className: string;
  dateStart: string;
  dateEnd: string;
  paymentMethod: string;
  dueDate: string;
  parcel: number | string;
  parcelValue: number | string;
};

export const studentInitialState = {
  id: '',
  adminId: '',
  name: '',
  rg: '',
  cpf: '',
  phone: '',
  email: '',
  cep: '',
  street: '',
  city: '',
  uf: '',
  roomId: '',
  roomName: '',
  day: '',
  classId: '',
  className: '',
  dateStart: '',
  dateEnd: '',
  paymentMethod: '',
  dueDate: '',
  parcel: '',
  parcelValue: '',
};
