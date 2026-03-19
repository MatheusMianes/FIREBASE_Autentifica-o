'use client';

import { useState } from 'react';
import {
  signInWithRedirect,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { useAuth } from '@/firebase';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { GoogleIcon } from '@/components/icons/google';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  email: z.string().email({ message: 'Por favor, insira um e-mail válido.' }),
  password: z.string().min(6, { message: 'A senha deve ter pelo menos 6 caracteres.' }),
});

export function LoginForm() {
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isEmailLoading, setIsEmailLoading] = useState(false);
  const [isPasswordResetLoading, setIsPasswordResetLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const { toast } = useToast();
  const auth = useAuth();
  const googleProvider = new GoogleAuthProvider();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: '', password: '' },
  });

  const handleGoogleSignIn = () => {
    if (!auth) return;
    setIsGoogleLoading(true);
    signInWithRedirect(auth, googleProvider).catch((error: any) => {
      toast({ variant: 'destructive', title: 'Falha no login com Google', description: error.message });
      setIsGoogleLoading(false);
    });
  };

  const handleEmailAuth = async (values: z.infer<typeof formSchema>) => {
    if (!auth) return;
    setIsEmailLoading(true);
    try {
      if (isSignUp) {
        const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
        await sendEmailVerification(userCredential.user);
        toast({ title: 'Confirme seu E-mail', description: 'Enviamos um link de confirmação para seu e-mail.' });
      } else {
        await signInWithEmailAndPassword(auth, values.email, values.password);
      }
    } catch (error: any) {
      let description = 'Ocorreu um erro. Por favor, tente novamente.';
      if (error.code) {
        switch (error.code) {
          case 'auth/user-not-found':
          case 'auth/wrong-password':
          case 'auth/invalid-credential':
            description = 'E-mail ou senha inválidos. Verifique suas credenciais e tente novamente.';
            break;
          case 'auth/email-already-in-use':
            description = 'Este e-mail já está em uso. Tente fazer login.';
            setIsSignUp(false);
            break;
          case 'auth/weak-password':
            description = 'A senha é muito fraca. Por favor, use uma senha com pelo menos 6 caracteres.';
            break;
          case 'auth/invalid-email':
            description = 'O formato do e-mail é inválido.';
            break;
          default:
            description = error.message;
            break;
        }
      }
      toast({ variant: 'destructive', title: 'Falha na autenticação', description });
    } finally {
      setIsEmailLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    const email = form.getValues('email');
    if (!email) {
      form.setError('email', {
        type: 'manual',
        message: 'Por favor, insira seu e-mail para redefinir a senha.',
      });
      return;
    }
    const isEmailValid = await form.trigger('email');
    if (!isEmailValid) {
      return;
    }

    if (!auth) return;
    setIsPasswordResetLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      toast({
        title: 'E-mail de redefinição enviado',
        description: 'Verifique sua caixa de entrada para o link de redefinição de senha.',
      });
    } catch (error: any) {
      let description = 'Ocorreu um erro. Por favor, tente novamente.';
      if (error.code === 'auth/user-not-found') {
        description = 'Nenhuma conta encontrada com este e-mail.';
      } else {
        description = error.message;
      }
      toast({
        variant: 'destructive',
        title: 'Falha ao enviar e-mail de redefinição',
        description,
      });
    } finally {
      setIsPasswordResetLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-sm mx-auto shadow-xl"> 
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-headline">{isSignUp ? 'Criar uma Conta' : 'Entre na sua conta'}</CardTitle>
        <CardDescription>{isSignUp ? 'Digite seu e-mail e senha para se cadastrar.' : 'Faça o seu login para continuar'}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleEmailAuth)} className="space-y-4">
            <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="nome@exemplo.com" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Senha</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                  </FormControl>
                  {!isSignUp && (
                    <div className="flex justify-end">
                      <Button
                        type="button"
                        variant="link"
                        className="px-0 text-xs h-auto font-normal"
                        onClick={handlePasswordReset}
                        disabled={isPasswordResetLoading}
                      >
                        {isPasswordResetLoading ? <Loader2 className="animate-spin" /> : 'Esqueceu a sua senha?'}
                      </Button>
                    </div>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isEmailLoading || isPasswordResetLoading}>{isEmailLoading ? <Loader2 className="animate-spin" /> : (isSignUp ? 'Cadastrar' : 'Entrar')}</Button>
          </form>
        </Form>
        <div className="relative"><div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div><div className="relative flex justify-center text-xs uppercase"><span className="px-2 text-muted-foreground bg-background">Ou continue com</span></div></div>
        <Button variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={isGoogleLoading}>{isGoogleLoading ? <Loader2 className="animate-spin" /> : <><GoogleIcon className="w-5 h-5 mr-2" />Entrar com Google</>}</Button>
      </CardContent>
      <CardFooter className="flex justify-center">
        <Button variant="link" onClick={() => setIsSignUp(!isSignUp)}>{isSignUp ? 'Já tem uma conta? Entrar' : "Não tem uma conta? Cadastre-se"}</Button>
      </CardFooter>
    </Card>
  );
}
