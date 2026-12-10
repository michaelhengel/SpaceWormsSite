import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { 
  useRegisterUser, 
  useLoginUser, 
  useLogoutUser, 
  useGetCurrentUser, 
  getGetCurrentUserQueryKey 
} from '@workspace/api-client-react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

const registerSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters').max(24, 'Username too long'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export function AuthSection() {
  const queryClient = useQueryClient();
  const { data: user, isLoading } = useGetCurrentUser({ query: { retry: false, queryKey: getGetCurrentUserQueryKey() } });
  const logoutUser = useLogoutUser();
  const loginUser = useLoginUser();
  const registerUser = useRegisterUser();

  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const registerForm = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: { username: '', email: '', password: '' },
  });

  const onLogin = (values: z.infer<typeof loginSchema>) => {
    setErrorMsg(null);
    loginUser.mutate({ data: values }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCurrentUserQueryKey() });
        setIsOpen(false);
        loginForm.reset();
      },
      onError: (err: any) => {
        setErrorMsg(err?.data?.error || 'Login failed');
      },
    });
  };

  const onRegister = (values: z.infer<typeof registerSchema>) => {
    setErrorMsg(null);
    registerUser.mutate({ data: values }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCurrentUserQueryKey() });
        setIsOpen(false);
        registerForm.reset();
      },
      onError: (err: any) => {
        setErrorMsg(err?.data?.error || 'Registration failed');
      },
    });
  };

  const handleLogout = () => {
    logoutUser.mutate(undefined, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCurrentUserQueryKey() });
      },
    });
  };

  if (isLoading) {
    return <div className="h-9 w-24 animate-pulse bg-white/5 rounded" />;
  }

  if (user) {
    return (
      <div className="flex items-center gap-4">
        <span className="font-mono text-sm tracking-[0.1em] text-[hsl(var(--pink))]">
          {user.username}
        </span>
        <button 
          onClick={handleLogout}
          className="font-mono text-xs uppercase tracking-[0.2em] text-[hsl(var(--dim))] hover:text-white transition-colors"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      setIsOpen(open);
      if (!open) {
        setErrorMsg(null);
      }
    }}>
      <DialogTrigger asChild>
        <button className="font-mono text-sm uppercase tracking-[0.2em] text-[hsl(var(--dim))] hover:text-white transition-colors">
          Log In
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[400px] bg-[rgba(6,4,18,0.95)] border border-[hsl(var(--line)/0.3)] text-white backdrop-blur-xl">
        <DialogHeader>
          <DialogTitle className="font-display font-bold text-2xl tracking-[0.1em] text-[hsl(var(--ion-hi))] mb-2">
            {mode === 'login' ? 'ACCESS TERMINAL' : 'INITIALIZE SIGNAL'}
          </DialogTitle>
        </DialogHeader>

        {errorMsg && (
          <div className="p-3 bg-red-500/10 border border-red-500/30 rounded text-red-400 font-mono text-sm">
            {errorMsg}
          </div>
        )}

        {mode === 'login' ? (
          <Form {...loginForm}>
            <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
              <FormField
                control={loginForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-mono text-xs uppercase tracking-[0.1em] text-[hsl(var(--dim))]">Email</FormLabel>
                    <FormControl>
                      <Input placeholder="angler@sector.com" {...field} className="bg-black/50 border-[hsl(var(--line)/0.3)] focus-visible:ring-[hsl(var(--ion))]" />
                    </FormControl>
                    <FormMessage className="text-red-400 font-mono text-xs" />
                  </FormItem>
                )}
              />
              <FormField
                control={loginForm.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-mono text-xs uppercase tracking-[0.1em] text-[hsl(var(--dim))]">Password</FormLabel>
                    <FormControl>
                      <Input type="password" {...field} className="bg-black/50 border-[hsl(var(--line)/0.3)] focus-visible:ring-[hsl(var(--ion))]" />
                    </FormControl>
                    <FormMessage className="text-red-400 font-mono text-xs" />
                  </FormItem>
                )}
              />
              <div className="pt-2 flex flex-col gap-3">
                <Button type="submit" disabled={loginUser.isPending} className="w-full bg-[hsl(var(--ion))] text-[#050310] hover:bg-white font-display font-bold tracking-[0.1em]">
                  {loginUser.isPending ? 'AUTHORIZING...' : 'LOG IN'}
                </Button>
                <button type="button" onClick={() => { setMode('register'); setErrorMsg(null); }} className="font-mono text-xs text-[hsl(var(--dim))] hover:text-white transition-colors">
                  No signal? Register here.
                </button>
              </div>
            </form>
          </Form>
        ) : (
          <Form {...registerForm}>
            <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-4">
              <FormField
                control={registerForm.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-mono text-xs uppercase tracking-[0.1em] text-[hsl(var(--dim))]">Callsign (Username)</FormLabel>
                    <FormControl>
                      <Input placeholder="SpaceAngler99" {...field} className="bg-black/50 border-[hsl(var(--line)/0.3)] focus-visible:ring-[hsl(var(--ion))]" />
                    </FormControl>
                    <FormMessage className="text-red-400 font-mono text-xs" />
                  </FormItem>
                )}
              />
              <FormField
                control={registerForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-mono text-xs uppercase tracking-[0.1em] text-[hsl(var(--dim))]">Email</FormLabel>
                    <FormControl>
                      <Input placeholder="angler@sector.com" {...field} className="bg-black/50 border-[hsl(var(--line)/0.3)] focus-visible:ring-[hsl(var(--ion))]" />
                    </FormControl>
                    <FormMessage className="text-red-400 font-mono text-xs" />
                  </FormItem>
                )}
              />
              <FormField
                control={registerForm.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-mono text-xs uppercase tracking-[0.1em] text-[hsl(var(--dim))]">Password (min 8 chars)</FormLabel>
                    <FormControl>
                      <Input type="password" {...field} className="bg-black/50 border-[hsl(var(--line)/0.3)] focus-visible:ring-[hsl(var(--ion))]" />
                    </FormControl>
                    <FormMessage className="text-red-400 font-mono text-xs" />
                  </FormItem>
                )}
              />
              <div className="pt-2 flex flex-col gap-3">
                <Button type="submit" disabled={registerUser.isPending} className="w-full bg-[hsl(var(--pink))] text-[#050310] hover:bg-white font-display font-bold tracking-[0.1em]">
                  {registerUser.isPending ? 'ESTABLISHING...' : 'REGISTER'}
                </Button>
                <button type="button" onClick={() => { setMode('login'); setErrorMsg(null); }} className="font-mono text-xs text-[hsl(var(--dim))] hover:text-white transition-colors">
                  Already in the network? Log in.
                </button>
              </div>
            </form>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  );
}
