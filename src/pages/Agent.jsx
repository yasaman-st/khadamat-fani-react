import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
const Agent = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");

  const { data } = useQuery({
    queryKey: ["brands", id],
    queryFn: () => {
      return axios
        .get(`http://yasaman.local:8001/brands/${id}`)
        .then((res) => res.data.data);
    },
  });
  if (data) console.log(data)
  return (
    <main
      className="container  my-5 d-flex justify-content-center"
      style={{ height: "100vh" }}
    >
      <div
        className="col-10 bg-light  rounded-top rounded-bottom"
        style={{ height: "100vh" }}
      >
        <div className="color--header--service rounded-top">
          <div className="padding--x pt-2 Fill--Title">{data?.name}</div>
          <div className="mx-3 px-4">
            <hr className="my-2" />
          </div>
        </div>
        <div className="px-5 pt-3 Fill--Content">{data?.description}</div>
      </div>
    </main>
  );
};
export default Agent;
