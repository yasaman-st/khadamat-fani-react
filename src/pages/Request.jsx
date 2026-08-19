import { useState } from "react";
import axios from "axios";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import ShowErrorPopup from "../components/ShowErrorPopup";
//import { useLocation } from "react-router-dom";
const Request = () => {
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const navigate = useNavigate();
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    serviceId: "",
    description: "",
  });
  const schema = yup.object().shape({
    firstName: yup
      .string()
      .trim()
      .max(12, "نام نمی‌تواند بیشتر از ۱۲ کاراکتر باشد")
      .required("وارد کردن نام الزامی است"),
    lastName: yup
      .string()
      .trim()
      .max(18, "ام خانوادگی نمی‌تواند بیشتر از ۱۸ کاراکتر باشد")
      .required("وارد کردن نام خانوادگی الزامی است"),
    phone: yup
      .string()
      .required("وارد کردن شماره تماس الزامی است")
      .matches(/^09\d{9}$/, "شماره موبایل باید با 09 شروع شود و ۱۱ رقم باشد"),
    serviceId: yup
      .number()
      .transform((value, originalValue) =>
        originalValue === "" ? undefined : value,
      )
      .typeError("یک سرویس انتخاب کنید")
      .positive("یک سرویس انتخاب کنید")
      .integer("شناسه سرویس معتبر نیست")
      .required("انتخاب سرویس الزامی است"),
    description: yup
      .string()
      .trim()
      .min(1, "توضیح دهید")
      .max(50, "توضیحات نمی‌تواند بیشتر از ۵۰ کاراکتر باشد")
      .required(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const mutation = useMutation({
    mutationFn: async (requestData) => {
      const queryParams = new URLSearchParams({
        name: requestData.name,
        phone: requestData.phone,
        serviceId: String(requestData.serviceId),
        description: requestData.description,
      });
      const url = `http://yasaman.local:8001/request-service?${queryParams.toString()}`;
      const res = await axios.get(url);
      return res; // این مهم است
    },
    onSuccess: (response) => {
      if (response.data.status !== "success") {
        setShowErrorPopup(true);
        return;
      }
      navigate("/", {
        replace: true,
        state: { showRequestSuccess: true },
      });
    },
    onError: (error) => {
      setShowErrorPopup(true);
    },
  });

  const onFormSubmit = (formData) => {
    const requestData = {
      name: `${formData.firstName.trim()} ${formData.lastName.trim()}`,
      phone: formData.phone.trim(),
      serviceId: Number(formData.serviceId),
      description: formData.description?.trim() || "",
    };

    mutation.mutate(requestData);
  };

  const { data: servicesData } = useQuery({
    queryKey: ["services"],
    queryFn: () => {
      return axios
        .get("http://yasaman.local:8001/services")
        .then((res) => res.data.data);
    },
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <main className="container-fluid py-4 request-page">
        <div className="row justify-content-center mx-0">
          <div className="col-12 col-sm-11 col-md-10 col-lg-8 col-xl-7">
            <div className="bg-light rounded request-box">
              <div className="color--header--service rounded-top">
                <div className="padding--x pt-2">ثبت درخواست سرویس</div>

                <div className="mx-3 px-2 px-md-4">
                  <hr className="my-2" />
                </div>
              </div>

              <div className="d-flex justify-content-center mt-3">
                <section className="col-12 px-3 px-md-4 py-2">
                  <form onSubmit={handleSubmit(onFormSubmit)}>
                    <div className="row g-3">
                      {/* نام */}
                      <div className="col-12 col-md-6">
                        <label className="form-label">نام</label>

                        <input
                          type="text"
                          className={`form-control ${
                            errors.firstName ? "inputErrosRequestService" : ""
                          }`}
                          onChange={handleChange}
                          placeholder="نام خود را وارد کنید"
                          {...register("firstName")}
                        />

                        <p className="errosRequestService">
                          {errors.firstName?.message}
                        </p>
                      </div>

                      {/* نام خانوادگی */}
                      <div className="col-12 col-md-6">
                        <label className="form-label">نام خانوادگی</label>

                        <input
                          type="text"
                          className={`form-control ${
                            errors.lastName ? "inputErrosRequestService" : ""
                          }`}
                          placeholder="نام خانوادگی خود را وارد کنید"
                          onChange={handleChange}
                          {...register("lastName")}
                        />

                        <p className="errosRequestService">
                          {errors.lastName?.message}
                        </p>
                      </div>

                      {/* شماره تماس */}
                      <div className="col-12 col-md-6">
                        <label className="form-label">شماره تماس</label>

                        <input
                          type="text"
                          inputMode="numeric"
                          className={`form-control ${
                            errors.phone ? "inputErrosRequestService" : ""
                          }`}
                          placeholder="شماره تماس"
                          onChange={handleChange}
                          {...register("phone")}
                        />

                        <p className="errosRequestService">
                          {errors.phone?.message}
                        </p>
                      </div>

                      {/* انتخاب سرویس */}
                      <div className="col-12 col-md-6">
                        <label className="form-label">انتخاب سرویس</label>

                        <select
                          className={`form-select custom-select ${
                            errors.serviceId ? "inputErrosRequestService" : ""
                          }`}
                          onChange={handleChange}
                          {...register("serviceId")}
                        >
                          <option value="">انتخاب کنید</option>

                          {servicesData?.map((service) => (
                            <option key={service.id} value={service.id}>
                              {service.name}
                            </option>
                          ))}
                        </select>

                        <p className="errosRequestService">
                          {errors.serviceId?.message}
                        </p>
                      </div>

                      {/* توضیحات */}
                      <div className="col-12">
                        <label className="form-label">توضیحات بیشتر</label>

                        <textarea
                          className={`form-control ${
                            errors.description ? "inputErrosRequestService" : ""
                          }`}
                          rows="5"
                          placeholder="توضیحات درخواست خود را وارد کنید"
                          onChange={handleChange}
                          {...register("description")}
                        />

                        <p className="errosRequestService">
                          {errors.description?.message}
                        </p>
                      </div>

                      {/* دکمه ثبت */}
                      <div className="col-12 d-grid d-md-flex justify-content-md-end submit-button-wrapper">
                        <button
                          type="submit"
                          className="btn btn-primary px-md-5"
                        >
                          ثبت درخواست
                        </button>
                      </div>
                    </div>
                  </form>
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>
      {showErrorPopup && (
        <ShowErrorPopup onClose={() => setShowErrorPopup(false)} />
      )}
    </>
  );
};
export default Request;
