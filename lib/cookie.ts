// export function getCookie(name: string): string | null {
//   if (typeof document === "undefined") return null;
//   const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
//   return match ? decodeURIComponent(match[2]) : null;
// }

export function getCookie(name: string): string | null {
  if (typeof localStorage === "undefined") return null;
  return localStorage.getItem(name);
}
export function getRole(): string | null {
  if (typeof localStorage === "undefined") return null;
  const token = localStorage.getItem("auth_token");
  if(!token){
    return null;
  }
  const decodedToken = JSON.parse(atob(token.split('.')[1]));
  return decodedToken.role;
}

export function getUser() {
  if (typeof localStorage === "undefined") return null;
  const user = localStorage.getItem("user");
  if(!user){
    return null;
  }
  return JSON.parse(user);
}
