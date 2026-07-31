import React, { useMemo, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import ListingLabel from '../components/Rooms/ListingLabel';
import Search from '../components/Search';

export type ListingOutletContext = {
  searchTerm: string;
};

function Listing() {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');

  const title = useMemo(() => {
    if (location.pathname.includes('/lista/alunos')) {
      return 'Alunos';
    }

    if (location.pathname.includes('/lista/cursos')) {
      return 'Cursos';
    }

    return 'Turmas';
  }, [location.pathname]);

  return (
    <div className="c-listing__wrapper c-rooms --listing">
      <Search
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder={`Pesquisar ${title.toLowerCase()}`}
      />
      <ListingLabel title={title}/>
      <Outlet context={{ searchTerm } as ListingOutletContext} />
    </div>
  );
}

export default Listing;
