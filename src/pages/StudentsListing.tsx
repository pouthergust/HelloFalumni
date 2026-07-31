import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import ListOptionButton from '../components/Buttons/ListOptionButton';
import { Student } from '../models/forms/Student';
import { listStudents } from '../services/data';
import { ListingOutletContext } from './Listing';

function StudentsListing() {
  const navigate = useNavigate();
  const { searchTerm } = useOutletContext<ListingOutletContext>();
  const [students, setStudents] = useState<Student[]>([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    listStudents()
      .then((savedStudents) => {
        setStudents(savedStudents);
      })
      .catch(() => setError('Não foi possível carregar os alunos.'))
      .finally(() => setIsLoading(false));
  }, []);

  const filteredStudents = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if (!normalizedSearch) {
      return students;
    }

    return students.filter((student) =>
      `${student.name} ${student.email} ${student.roomName} ${student.className}`.toLowerCase().includes(normalizedSearch),
    );
  }, [searchTerm, students]);

  return (
    <>
      {isLoading ? <p>Carregando alunos...</p> : null}
      {error ? <p>{error}</p> : null}
      {!isLoading && !filteredStudents.length ? <p>Nenhum aluno cadastrado.</p> : null}
      {filteredStudents.map((student) => (
        <div key={student.id} className="c-rooms__item wrapper">
          <div>
            <span className="c-rooms__title">{student.name}</span>
            <p>{student.className} · {student.roomName}</p>
          </div>
          <ListOptionButton handleClick={() => navigate(`/cadastro/aluno?id=${student.id}`)} type="edit"/>
          <ListOptionButton handleClick={() => navigate(`/cadastro/aluno?id=${student.id}&mode=view`)} type="view"/>
        </div>
      ))}
    </>
  );
}

export default StudentsListing;
