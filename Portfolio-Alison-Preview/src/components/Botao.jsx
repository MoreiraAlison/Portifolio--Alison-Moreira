
export default function Botao({ texto, funcaoClick }) {
  return (
    <button
      type="button"
      onClick={funcaoClick}
    >
      {texto}
    </button>
  );
}
