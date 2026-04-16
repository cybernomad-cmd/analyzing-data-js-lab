export function combineUsers(...arrays) {
  const users = arrays.flat();

  const merge_date = new Date().toISOString().split('T')[0];

  return {
    users,
    merge_date
  };
}