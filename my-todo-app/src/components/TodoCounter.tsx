interface TodoCounterProps {
  count: number;
}

function TodoCounter({ count }: TodoCounterProps) {
  return (
    <div style={{ textAlign: 'center', marginBottom: '15px', color: '#666' }}>
      Осталось задач: <strong>{count}</strong>
    </div>
  );
}

export default TodoCounter;
