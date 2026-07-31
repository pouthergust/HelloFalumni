import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import RoomsList from '../components/lists/RoomsList';
import { Room } from '../models/forms/Room';
import { listRooms } from '../services/data';
import { ListingOutletContext } from './Listing';

function RoomsListing() {
  const navigate = useNavigate();
  const { searchTerm } = useOutletContext<ListingOutletContext>();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    listRooms()
      .then((savedRooms) => {
        setRooms(savedRooms);
      })
      .catch(() => setError('Não foi possível carregar as turmas.'))
      .finally(() => setIsLoading(false));
  }, []);

  const filteredRooms = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if (!normalizedSearch) {
      return rooms;
    }

    return rooms.filter((room) =>
      `${room.name} ${room.className} ${room.day}`.toLowerCase().includes(normalizedSearch),
    );
  }, [rooms, searchTerm]);

  return (
    <>
      {isLoading ? <p>Carregando turmas...</p> : null}
      {error ? <p>{error}</p> : null}
      {!isLoading && !filteredRooms.length ? <p>Nenhuma turma cadastrada.</p> : null}
      {filteredRooms.length ? (
        <RoomsList
          rooms={filteredRooms}
          onEdit={(room) => navigate(`/cadastro/turma?id=${room.id}`)}
          onView={(room) => navigate(`/cadastro/turma?id=${room.id}&mode=view`)}
        />
      ) : null}
    </>
  );
}

export default RoomsListing;
