import { useQueryClient } from "@tanstack/react-query";
import { useGetMe, useLogin, useRegister, useLogout, getGetMeQueryKey } from "@workspace/api-client-react";
import { useToast } from "./use-toast";
import { useLocation } from "wouter";

export function useAuthState() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();

  const { data: user, isLoading, error } = useGetMe({
    query: {
      retry: false,
      queryKey: getGetMeQueryKey(),
      staleTime: 1000 * 60 * 5, // 5 minutes
    }
  });

  const loginMutation = useLogin({
    mutation: {
      onSuccess: (data) => {
        // Set token in localStorage or cookie depending on backend auth mechanism.
        // Assuming the backend sets HttpOnly cookies, we just invalidate the query.
        queryClient.setQueryData(getGetMeQueryKey(), data.user);
        toast({ title: "تم تسجيل الدخول بنجاح", description: "أهلاً بك في عقارات عسير" });
        setLocation("/dashboard");
      },
      onError: (err) => {
        toast({ 
          title: "خطأ في تسجيل الدخول", 
          description: "تأكد من البريد الإلكتروني وكلمة المرور", 
          variant: "destructive" 
        });
      }
    }
  });

  const registerMutation = useRegister({
    mutation: {
      onSuccess: (data) => {
        queryClient.setQueryData(getGetMeQueryKey(), data.user);
        toast({ title: "تم إنشاء الحساب بنجاح", description: "مرحباً بك معنا" });
        setLocation("/dashboard");
      },
      onError: () => {
        toast({ 
          title: "خطأ في التسجيل", 
          description: "حاول مرة أخرى", 
          variant: "destructive" 
        });
      }
    }
  });

  const logoutMutation = useLogout({
    mutation: {
      onSuccess: () => {
        queryClient.setQueryData(getGetMeQueryKey(), null);
        toast({ title: "تم تسجيل الخروج" });
        setLocation("/");
      }
    }
  });

  return {
    user: error ? null : user,
    isLoading,
    login: loginMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    register: registerMutation.mutateAsync,
    isRegistering: registerMutation.isPending,
    logout: logoutMutation.mutateAsync,
    isLoggingOut: logoutMutation.isPending,
  };
}
