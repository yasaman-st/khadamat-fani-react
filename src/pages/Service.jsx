import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
const Srvice = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");

  const { data } = useQuery({
    queryKey: ["services", id],
    queryFn: () => {
      return axios
        .get(`http://yasaman.local:8001/services/${id}`)
        .then((res) => (res.data.data));
    },
  });


  return (
    <main
      className="container  my-5 d-flex justify-content-center"
      style={{ height: "100vh" }}
    >
      <div
        className="col-10 bg-light rounded-top rounded-bottom"
        style={{ height: "100vh" }}
      >
        <div className="color--header--service rounded-top">
          <div className="padding--x pt-2 Fill--Title">{data?.name}</div>
          <div className="row mt-2 px-5">
            <ul className="article-data d-flex">
              <li>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18px"
                  height="18px"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="me-1 text-muted"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                <span className="text-muted small me-1 Fill-PublishDate"></span>
              </li>
              <li className="me-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18px"
                  height="18px"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="me-1 text-muted"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
                <span className="text-muted small me-1 Fill--VisitCont"></span>
              </li>
              <li className="me-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18px"
                  height="18px"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="me-1 text-muted"
                >
                  <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                </svg>
                <span className="text-muted small me-1 Fill--Author"></span>
              </li>
            </ul>
          </div>
          <div className="mx-3 px-4">
            <hr className="my-2" />
          </div>
        </div>
        <div className="px-5 pt-3 Fill--Content">{data?.description}</div>
      </div>
    </main>
  );
};
export default Srvice;
