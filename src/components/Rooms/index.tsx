import React, { useEffect, useState } from 'react';
import GoToList from '../Buttons/GoToList';
import { Room } from '../../models/forms/Room';
import { listRooms } from '../../services/data';

function Rooms() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    listRooms()
      .then((savedRooms) => {
        setRooms(savedRooms.slice(0, 6));
      })
      .catch(() => setError('Não foi possível carregar as turmas.'))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <section className="c-rooms container">
      <GoToList title="Turmas" navigateTo="/lista/turmas"/>
      {isLoading ? <p>Carregando turmas...</p> : null}
      {error ? <p>{error}</p> : null}
      {!isLoading && !rooms.length ? <p>Nenhuma turma cadastrada.</p> : null}
      <div className="c-rooms__grid">
        {rooms.map((element, index) => {
          return (
            <button key={element.id || index} className="c-button --pri">
              {element.name}
            </button>
          )
        })}
      </div>
    </section>
  );


}

export default Rooms;
