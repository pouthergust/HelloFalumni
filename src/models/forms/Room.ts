export type Room = {
  id?: string;
  adminId?: string;
  name: string;
  classId: string;
  className: string;
  classStart: string;
  classEnd: string;
  day: string;
  periodId: string;
  periodName: string;
}   

export const roomInitialState = {
  id: '',
  adminId: '',
  name: '',
  classId: '',
  className: '',
  classStart: '',
  classEnd: '',
  day: '',
  periodId: '',
  periodName: '',
}
