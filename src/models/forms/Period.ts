export type Period = {
  id?: string;
  adminId?: string;
  name: string;
  classScheduleStart: string;
  classScheduleEnd: string;
  maxStudent: number;
};

export const periodInitialState = {
  id: '',
  adminId: '',
  name: '',
  classScheduleStart: '',
  classScheduleEnd: '',
  maxStudent: 6,
};
