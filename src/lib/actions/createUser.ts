'use server' 
import { registerSchema } from "@/validations/users" 
import { prisma } from "@/lib/prismaClient" 
import bcryptjs from "bcryptjs" 
import { signIn } from "@/auth" 
import { redirect } from "next/navigation"
import { ZodError } from "zod"
// ActionStateの型定義 
type ActionState = { 
    success: boolean;
    errors: Record<string, string[]> // エラーの内容を一つずつ書いていくと長くなるので、Record型を使う
}

function handleValidationError(error: ZodError): ActionState { 
    const { fieldErrors, formErrors } = error.flatten(); 
    const castedFieldErrors = fieldErrors as Record<string, string[]>;
    // zodの仕様でパスワード一致確認のエラーは formErrorsで渡ってくる 
    // formErrorsがある場合は、confirmPasswordフィールドにエラーを追加 
    if (formErrors.length > 0) { 
        return { success: false, errors: { ...fieldErrors, confirmPassword: formErrors 
    }}} 
    return { success: false, errors: castedFieldErrors }; 
} 
// カスタムエラー処理 
function handleError(customErrors: Record<string, string[]>): ActionState { 
  return { success: false, errors: customErrors }; 
}

// udemy-basicのcontactForm()からコピペ
export async function createUser(
    prevState: ActionState,
    formData: FormData
) : Promise<ActionState> { 
    // フォームから返ってきた情報を取得
    const rawFormData = Object.fromEntries( // 4つの値を取得してObjectに変換
        ["name", "email", "password", "confirmPassword"].map((field) => [
            field, 
            formData.get(field) as string, 
        ]) 
    ) as Record<string, string>;

    // バリデーションチェック
    const validationResult = registerSchema.safeParse(rawFormData)
    if(!validationResult.success){
        return handleValidationError(validationResult.error)
    }

    // DBに既にメールアドレスが存在していないかチェック
    const existingUser = await prisma.user.findUnique({
        where: { email: rawFormData.email }}) 
    if (existingUser) { 
        return handleError({ email: ['このメールアドレスはすでに登録されています'] })
    }

    // DB登録
    const hashedPassword = await bcryptjs.hash(rawFormData.password, 12)
    await prisma.user.create({ 
        data: { 
            name: rawFormData.name, 
            email: rawFormData.email, 
            password: hashedPassword, 
        }})

    // dashboardにリダイレクト(authenticate.tsからコピペ)
    await signIn('credentials', { 
        ...Object.fromEntries(formData), 
        redirect: false,
    });
    redirect('/dashboard')
}