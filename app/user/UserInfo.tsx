type User = {
  id: number;
  name: string;
  email: string;
};
const UserInfo = ({ data }: {data: User}) => {
  return (
    <>
      <div>{data?.name}</div>
      <div>{data?.email}</div>
      <div>{data?.id}</div>
    </>
  )
}
export default UserInfo