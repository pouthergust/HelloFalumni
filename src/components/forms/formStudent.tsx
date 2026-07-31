import React, { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Class } from '../../models/forms/Class';
import { FormField } from '../../models/forms/FormField';
import { Room } from '../../models/forms/Room';
import { Student, studentInitialState } from '../../models/forms/Student';
import { getStudentById, listClasses, listRooms, saveStudent } from '../../services/data';
import FormBasicBoilerplate from './formBasicBoilerplate';

function FormsStudent() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [student, setStudent] = useState<Student>(studentInitialState);
  const [classes, setClasses] = useState<Class[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const studentId = searchParams.get('id');
  const isReadOnly = searchParams.get('mode') === 'view';

  const filteredRooms = useMemo(() => {
    if (!student.classId) {
      return rooms;
    }

    return rooms.filter((room) => room.classId === student.classId);
  }, [rooms, student.classId]);

  const selectedClass = useMemo(
    () => classes.find((item) => item.id === student.classId),
    [classes, student.classId],
  );

  const selectedRoom = useMemo(
    () => rooms.find((item) => item.id === student.roomId),
    [rooms, student.roomId],
  );
  
  const formFields: FormField[] = [
    { field: 'nome',             type: 'text', value: student.name,
      change: (e: ChangeEvent<HTMLInputElement>) => setStudent({...student, name: e.target.value})},

    { field: 'rg',               type: 'text', value: student.rg,
      change: (e: ChangeEvent<HTMLInputElement>) => setStudent({...student, rg: e.target.value})},

    { field: 'cpf',              type: 'text', value: student.cpf,
      change: (e: ChangeEvent<HTMLInputElement>) => setStudent({...student, cpf: e.target.value})},

    { field: 'telefone',         type: 'tel', value: student.phone,
      change: (e: ChangeEvent<HTMLInputElement>) => setStudent({...student, phone: e.target.value})},

    { field: 'e-mail',           type: 'email', value: student.email,
      change: (e: ChangeEvent<HTMLInputElement>) => setStudent({...student, email: e.target.value})},

    { field: 'cep',              type: 'text', value: student.cep,
      change: (e: ChangeEvent<HTMLInputElement>) => setStudent({...student, cep: e.target.value})},

    { field: 'rua',              type: 'text', value: student.street,
      change: (e: ChangeEvent<HTMLInputElement>) => setStudent({...student, street: e.target.value})},

    { field: 'cidade',           type: 'text', value: student.city,
      change: (e: ChangeEvent<HTMLInputElement>) => setStudent({...student, city: e.target.value})},

    { field: 'uf',               type: 'text', value: student.uf,
      change: (e: ChangeEvent<HTMLInputElement>) => setStudent({...student, uf: e.target.value})},

    { field: 'dia',              type: 'text', value: student.day,
      change: (e: ChangeEvent<HTMLInputElement>) => setStudent({...student, day: e.target.value})},

    { field: 'data de inicio',   type: 'date', value: student.dateStart,
      change: (e: ChangeEvent<HTMLInputElement>) => setStudent({...student, dateStart: e.target.value})},

    { field: 'data de término',   type: 'date', value: student.dateEnd,
      change: (e: ChangeEvent<HTMLInputElement>) => setStudent({...student, dateEnd: e.target.value})},

    { field: 'pagamento',        type: 'text', value: student.paymentMethod,
      change: (e: ChangeEvent<HTMLInputElement>) => setStudent({...student, paymentMethod: e.target.value})},

    { field: 'vencimento',       type: 'date', value: student.dueDate,
      change: (e: ChangeEvent<HTMLInputElement>) => setStudent({...student, dueDate: e.target.value})},

    { field: 'n° de parcelas',   type: 'number', value: student.parcel,
      change: (e: ChangeEvent<HTMLInputElement>) => setStudent({...student, parcel: e.target.value})},

    { field: 'valor da parcela', type: 'number', value: student.parcelValue,
      change: (e: ChangeEvent<HTMLInputElement>) => setStudent({...student, parcelValue: e.target.value})},
  ];

  useEffect(() => {
    setIsLoading(true);

    Promise.all([listClasses(), listRooms(), studentId ? getStudentById(studentId) : Promise.resolve(null)])
      .then(([savedClasses, savedRooms, savedStudent]) => {
        setClasses(savedClasses);
        setRooms(savedRooms);

        if (savedStudent) {
          setStudent(savedStudent);
        }
      })
      .catch(() => setError('Não foi possível carregar os dados do aluno.'))
      .finally(() => setIsLoading(false));
  }, [studentId]);

  useEffect(() => {
    if (!selectedClass) {
      return;
    }

    setStudent((currentStudent) => ({
      ...currentStudent,
      className: selectedClass.name,
    }));
  }, [selectedClass]);

  useEffect(() => {
    if (!selectedRoom) {
      return;
    }

    setStudent((currentStudent) => ({
      ...currentStudent,
      roomName: selectedRoom.name,
      day: currentStudent.day || selectedRoom.day,
    }));
  }, [selectedRoom]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (isReadOnly) {
      navigate('/lista/alunos');
      return;
    }

    setError('');
    setIsSaving(true);

    try {
      await saveStudent({
        ...student,
        parcel: Number(student.parcel),
        parcelValue: Number(student.parcelValue),
      });
      navigate('/lista/alunos');
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Não foi possível salvar o aluno.');
    } finally {
      setIsSaving(false);
    }
  };
  
  return (
  <FormBasicBoilerplate
    handleSubmit={handleSubmit}
    title={isReadOnly ? 'Visualização de Aluno' : 'Cadastro de Aluno'}
  >
    {isLoading ? <p>Carregando aluno...</p> : null}
    {error ? <p>{error}</p> : null}

    <label className="c-label" htmlFor="student-class"><p>curso</p>
      <select
        id="student-class"
        className="c-input"
        value={student.classId}
        onChange={(event) => setStudent({
          ...student,
          classId: event.target.value,
          roomId: '',
          roomName: '',
        })}
        disabled={isLoading || isSaving || isReadOnly}
        required
      >
        <option value="">Selecione um curso</option>
        {classes.map((item) => (
          <option key={item.id} value={item.id}>{item.name}</option>
        ))}
      </select>
    </label>

    <label className="c-label" htmlFor="student-room"><p>turma</p>
      <select
        id="student-room"
        className="c-input"
        value={student.roomId}
        onChange={(event) => setStudent({
          ...student,
          roomId: event.target.value,
        })}
        disabled={isLoading || isSaving || isReadOnly || !filteredRooms.length}
        required
      >
        <option value="">Selecione uma turma</option>
        {filteredRooms.map((item) => (
          <option key={item.id} value={item.id}>{item.name}</option>
        ))}
      </select>
    </label>

    {formFields.map((element, key) => {
        return (
          <label className="c-label" htmlFor={element.field} key={key}><p>{element.field}</p>
            <input
              id={element.field}
              className="c-input"
              type={element.type}
              placeholder={element.field}
              value={element.value as string}
              onChange={element.change}
              disabled={isLoading || isSaving || isReadOnly}
              required
            />
          </label>
        )
      })}

      {!classes.length ? <p>Cadastre um curso antes de criar alunos.</p> : null}
      {!rooms.length ? <p>Cadastre uma turma antes de criar alunos.</p> : null}

      <button className="c-button --pri --submit" disabled={isLoading || isSaving || !classes.length || !rooms.length}>
        {isReadOnly ? 'Voltar para alunos' : isSaving ? 'Salvando...' : 'Enviar'}
      </button>
  </FormBasicBoilerplate>
  ) ;
}

export default FormsStudent;
