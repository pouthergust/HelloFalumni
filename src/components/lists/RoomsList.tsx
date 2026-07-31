import React from 'react';
import ListOptionButton from "../Buttons/ListOptionButton";
import { Room } from "../../models/forms/Room";

type RoomsListProps = {
  rooms: Room[];
  onEdit: (room: Room) => void;
  onView: (room: Room) => void;
}

function RoomsList({ rooms, onEdit, onView }: RoomsListProps) {
  return (
    <div className="c-rooms --listing">
      {rooms.map((element) => {
        return (
          <div key={element.id} className="c-rooms__item wrapper">
            <div>
              <span className="c-rooms__title">{element.name}</span>
              <p>{element.className} · {element.day}</p>
            </div>
            <ListOptionButton handleClick={() => onEdit(element)} type="edit"/>
            <ListOptionButton handleClick={() => onView(element)} type="view"/>
          </div>
        )
      })}
    </div>
  )
}

export default RoomsList;
