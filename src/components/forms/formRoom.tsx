import React, { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Class } from '../../models/forms/Class';
import { Period } from '../../models/forms/Period';
import { Room, roomInitialState } from '../../models/forms/Room';
import { getRoomById, listClasses, listPeriods, saveRoom } from '../../services/data';
import FormBasicBoilerplate from './formBasicBoilerplate';

function FormsRoom() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [room, setRoom] = useState<Room>(roomInitialState);
  const [classes, setClasses] = useState<Class[]>([]);
  const [periods, setPeriods] = useState<Period[]>([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const roomId = searchParams.get('id');
  const isReadOnly = searchParams.get('mode') === 'view';

  const selectedClass = useMemo(
    () => classes.find((item) => item.id === room.classId),
    [classes, room.classId],
  );

  const selectedPeriod = useMemo(
    () => periods.find((item) => item.id === room.periodId),
    [periods, room.periodId],
  );

  useEffect(() => {
    setIsLoading(true);

    Promise.all([listClasses(), listPeriods(), roomId ? getRoomById(roomId) : Promise.resolve(null)])
      .then(([savedClasses, savedPeriods, savedRoom]) => {
        setClasses(savedClasses);
        setPeriods(savedPeriods);

        if (savedRoom) {
          setRoom(savedRoom);
        }
      })
      .catch(() => setError('Não foi possível carregar os dados da turma.'))
      .finally(() => setIsLoading(false));
  }, [roomId]);

  useEffect(() => {
    if (!selectedClass) {
      return;
    }

    setRoom((currentRoom) => ({
      ...currentRoom,
      className: selectedClass.name,
    }));
  }, [selectedClass]);

  useEffect(() => {
    if (!selectedPeriod) {
      return;
    }

    setRoom((currentRoom) => ({
      ...currentRoom,
      periodName: selectedPeriod.name,
    }));
  }, [selectedPeriod]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (isReadOnly) {
      navigate('/lista/turmas');
      return;
    }

    setError('');
    setIsSaving(true);

    try {
      await saveRoom(room);
      navigate('/lista/turmas');
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Não foi possível salvar a turma.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <FormBasicBoilerplate
      title={isReadOnly ? 'Visualização de Turma' : 'Cadastro de Turmas'}
      handleSubmit={handleSubmit}
    >
      {isLoading ? <p>Carregando turma...</p> : null}
      {error ? <p>{error}</p> : null}

      <label className="c-label" htmlFor="room-name"><p>turma</p>
        <input
          id="room-name"
          className="c-input"
          type="text"
          placeholder="turma"
          value={room.name}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setRoom({...room, name: e.target.value})}
          disabled={isLoading || isSaving || isReadOnly}
          required
        />
      </label>

      <label className="c-label" htmlFor="room-start"><p>horário das aulas (início)</p>
        <input
          id="room-start"
          className="c-input"
          type="time"
          value={room.classStart as string}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setRoom({...room, classStart: e.target.value})}
          disabled={isLoading || isSaving || isReadOnly}
          required
        />
      </label>

      <label className="c-label" htmlFor="room-end"><p>horário das aulas (término)</p>
        <input
          id="room-end"
          className="c-input"
          type="time"
          value={room.classEnd as string}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setRoom({...room, classEnd: e.target.value})}
          disabled={isLoading || isSaving || isReadOnly}
          required
        />
      </label>

      <label className="c-label" htmlFor="room-class"><p>curso</p>
        <select
          id="room-class"
          className="c-input"
          value={room.classId}
          onChange={(event) => setRoom({...room, classId: event.target.value})}
          disabled={isLoading || isSaving || isReadOnly}
          required
        >
          <option value="">Selecione um curso</option>
          {classes.map((item) => (
            <option key={item.id} value={item.id}>{item.name}</option>
          ))}
        </select>
      </label>

      <label className="c-label" htmlFor="room-period"><p>período</p>
        <select
          id="room-period"
          className="c-input"
          value={room.periodId}
          onChange={(event) => setRoom({...room, periodId: event.target.value})}
          disabled={isLoading || isSaving || isReadOnly}
          required
        >
          <option value="">Selecione um período</option>
          {periods.map((item) => (
            <option key={item.id} value={item.id}>{item.name}</option>
          ))}
        </select>
      </label>

      <label className="c-label" htmlFor="room-day"><p>dia</p>
        <input
          id="room-day"
          className="c-input"
          type="text"
          placeholder="dia"
          value={room.day}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setRoom({...room, day: e.target.value})}
          disabled={isLoading || isSaving || isReadOnly}
          required
        />
      </label>

      {!classes.length ? <p>Cadastre um curso antes de criar turmas.</p> : null}
      {!periods.length ? <p>Cadastre um período antes de criar turmas.</p> : null}

      <button className="c-button --sec --submit" type="button" onClick={() => navigate('/cadastro/periodo')}>
        Adicionar Período
      </button>
      <button className="c-button --pri --submit" disabled={isLoading || isSaving || !classes.length || !periods.length}>
        {isReadOnly ? 'Voltar para turmas' : isSaving ? 'Salvando...' : 'Enviar'}
      </button>
    </FormBasicBoilerplate>
  );
}

export default FormsRoom;
