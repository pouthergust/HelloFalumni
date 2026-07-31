export type Class = {
  id?: string;
  adminId?: string;
  name: string;
  duration: number | string;
  value: number | string;
  parcel: number | string;
  description: string;
};

export const classInitialState = {
  id: '',
  adminId: '',
  name: '',
  duration: '',
  value: '',
  parcel: '',
  description: '',
};
