import { useDispatch, useSelector } from "react-redux";
import { squareClicked, resetBoard } from "../store/boardSlice";

function Square({ id, color, onClick }) {
  const backgroundColor = color;
  return (
    <button
      className="square"
      style={{ backgroundColor }}
      onClick={() => onClick(id)}
      aria-label={`square-${id}`}
    />
  );
}

export default function ChessBoard() {
  const squares = useSelector((state) => state.board.squares);
  const dispatch = useDispatch();

  const handleSquareClick = (id) => {
    dispatch(squareClicked(id));
  };

  return (
    <div className="board-wrapper">
      <div className="board">
        {squares.flat().map((sq) => (
          <Square
            key={sq.id}
            id={sq.id}
            color={sq.currentColor}
            onClick={handleSquareClick}
          />
        ))}
      </div>
      <div className="controls">
        <button className="reset-btn" onClick={() => dispatch(resetBoard())}>
          Reset
        </button>
      </div>
    </div>
  );
}
