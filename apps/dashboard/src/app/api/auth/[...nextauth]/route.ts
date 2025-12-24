import api from "@/lib/api";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

interface UserWithToken {
  id: string;
  email: string;
  token: string;
}

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const { data } = await api.post("/auth/login", credentials);
          if (data.token) {
            return { ...data.user, token: data.token };
          }
          return null;
        } catch {
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = (user as UserWithToken).token;
        token.email = (user as UserWithToken).email;
        token.id = (user as UserWithToken).id;
        token.user = (user as UserWithToken);
      }
      return token;
    },
    async session({ session, token }) {
      session.user = token.user as UserWithToken;
      return session;
    },
  },
});

export { handler as GET, handler as POST };

