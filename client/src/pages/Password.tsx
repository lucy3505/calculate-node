// import { Label, TextInput } from "flowbite-react";

// export default function Password() {

//   const handleSubmit = async (e) => {
//     const [formData, setFormDate] = useState({});
//     e.preventDefault();
//     const { password } = formData;
//     if (!password ) {
//       // return setErrorMessage("please fill all fields");
//       return dispatch(signInFailure("please fill all fields"));
//     }
//     try {
//       dispatch(signInStart());
//       const res = await fetch("/api/auth/signin ", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });
//       const data = await res.json();
//       if (data.success === false) {
//         return dispatch(signInFailure(data.message));
//         // setLoading(false);
//         // return setErrorMessage(data.message);
//       }
//       if (res.ok) {
//         dispatch(signInSuccess(data));
//         navigate("/");
//         // setLoading(false);
//       }
//     } catch (error) {
//       dispatch(signInFailure(error.message));
//       // setErrorMessage(error.message);
//       // setLoading(false);
//     }
//   };
//   return (
//     <div>
//       <form>
//         <Label value="Password" className="text-green-600 text-1xl" onSubmit={handleSubmit}/>
//         <TextInput
//           type="email"
//           placeholder="name@company.com"
//           id="password"
//           // onChange={handleChange}
//           color="success"
//         />
//       </form>
//     </div>
//   );
// }
