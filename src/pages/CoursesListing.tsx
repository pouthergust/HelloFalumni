import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import ListOptionButton from '../components/Buttons/ListOptionButton';
import { Class } from '../models/forms/Class';
import { listClasses } from '../services/data';
import { ListingOutletContext } from './Listing';

function CoursesListing() {
  const navigate = useNavigate();
  const { searchTerm } = useOutletContext<ListingOutletContext>();
  const [courses, setCourses] = useState<Class[]>([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    listClasses()
      .then((savedCourses) => {
        setCourses(savedCourses);
      })
      .catch(() => setError('Não foi possível carregar os cursos.'))
      .finally(() => setIsLoading(false));
  }, []);

  const filteredCourses = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if (!normalizedSearch) {
      return courses;
    }

    return courses.filter((course) =>
      `${course.name} ${course.description}`.toLowerCase().includes(normalizedSearch),
    );
  }, [courses, searchTerm]);

  return (
    <>
      {isLoading ? <p>Carregando cursos...</p> : null}
      {error ? <p>{error}</p> : null}
      {!isLoading && !filteredCourses.length ? <p>Nenhum curso cadastrado.</p> : null}
      {filteredCourses.map((course) => (
        <div key={course.id} className="c-rooms__item wrapper">
          <div>
            <span className="c-rooms__title">{course.name}</span>
            <p>{course.duration} meses · {course.value}</p>
          </div>
          <ListOptionButton handleClick={() => navigate(`/cadastro/curso?id=${course.id}`)} type="edit"/>
          <ListOptionButton handleClick={() => navigate(`/cadastro/curso?id=${course.id}&mode=view`)} type="view"/>
        </div>
      ))}
    </>
  );
}

export default CoursesListing;
