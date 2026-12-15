"use client";
import { useContext } from "react";
import { authContext } from "@/lib/store/auth-context";
export default function Nav() {
  const { user, loading, logout } = useContext(authContext);
  return (
    <header>
      <div className="flex items-center justify-between">
        {user && !loading && (
          <div className="flex items-center gap-2">
            {/* img */}
            <div className="h-[40px] w-[40px] rounded-full overflow-hidden">
              <img
                className="h-full w-full object-cover"
                src={user.photoURL}
                alt={user.displayName}
                referrerPolicy="no-referrer"
              />
            </div>

            {/*name*/}
            <small>Hi, {user.displayName}!</small>
          </div>
        )}
        {user && !loading && (
          <nav className="flex items-center gap-4">
            <div>
              <button
                className="border-red-600 border-2 rounded-2xl"
                onClick={logout}
              >
                Sign Out
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
