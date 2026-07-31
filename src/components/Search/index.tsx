import React from 'react';

import searchIcon from '../../assets/search.svg'

type SearchProps = {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
};

function Search({ value = '', onChange, placeholder = 'pesquisar' }: SearchProps) {
  return (
    <label className="c-input --search">
      <input
        id="search"
        type="search"
        name="search"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
      />
      <img src={searchIcon} alt="Icone de pesquisa" width="17" height="17"/>
    </label>
  );
}

export default Search;
