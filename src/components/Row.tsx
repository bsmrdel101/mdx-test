interface Props {
  gap: string
  layout: 'center' | 'start' | 'space-between' | 'space-evenly'
  children: any
}


export default function Row({ gap = '0.5rem', layout = 'start', children }: Props) {
  return (
    <div style={{ display: 'flex', gap, justifyContent: layout }}>
      { children }
    </div>
  );
}
