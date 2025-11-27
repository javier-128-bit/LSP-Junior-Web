import LoginPeminjam from "../../../component/auth/loginPeminjam";
import { useState } from "react";
import LoginAdmin from "../../../component/auth/loginAdmin";

const LoginPage = () => {
  const [pilihan, setPilihan] = useState(0);
  return (
    <>
      {pilihan === 0 ? (
        <LoginPeminjam setPilihan={setPilihan} />
      ) : (
        <LoginAdmin setPilihan={setPilihan} />
      )}
    </>
  );
};

export default LoginPage;
