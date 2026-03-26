export async function loginApi(payload) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const { email, password } = payload;
            if (email === "blocked@example.com") reject({ status: 403, message: "User is blocked" });
            else if (email === "server@example.com") reject({ status: 500, message: "Server error" });
            else if (email === "network@example.com") reject({ status: 0, message: "Network error" });
            else if (password !== "123456") reject({ status: 401, message: "Wrong password or email" });
            else resolve({ success: true, userId: "user-1" });
        }, 1000);
    });
}

export async function verifyCodeApi(payload) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (payload.code !== "123456") reject({ status: 400, message: "invalid code" });
      else resolve({ success: true });
    }, 1000);
  });
}

export async function registerApi(payload) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!payload.email || !payload.password) {
        reject({ status: 400, message: "Missing required fields" });
      } else {
        resolve({ success: true, message: "Registration successful" });
      }
    }, 1000);
  });
}

export async function getUserProfileApi() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        userId: "Artem2",
        email: "artemoff256@gmail.com",
        username: "Artem Popov",
        createdAt: "2023-01-01"
      });
    }, 500);
  });
}
