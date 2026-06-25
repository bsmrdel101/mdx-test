interface AbilityScoreProps {
  name: string;
  score: string;
}


export function AbilityScore({ name, score }: AbilityScoreProps) {
  const modifier = Math.floor((Number(score) - 10) / 2);

  
  return (
    <div className="ability-score">
      <div style={{ marginBottom: '0.2rem' }}><strong>{ name }</strong></div>
      <div style={{ background: '#494b55', borderRadius: '1rem' }}>
        { modifier >= 0 ? `+${modifier}` : modifier }
      </div>
      <div>{ score }</div>
    </div>
  );
}
