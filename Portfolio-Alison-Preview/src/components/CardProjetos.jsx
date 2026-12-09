
export default function CardProjetos({
  imagem,
  alt,
  titulo,
  descricao,
  link
}) {
  return (
    <article className="Card-Projetos-Container">
      <img
        src={imagem}
        alt={alt}
        className="Card-Projetos-Imagem"
        loading="lazy"
      />

      <h3 className="Card-Projetos-Titulo">
        {titulo}
      </h3>

      <p className="Card-Projetos-Descricao">
        {descricao}
      </p>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="Card-Projetos-Link"
      >
        Conhecer projeto →
      </a>
    </article>
  );
}
