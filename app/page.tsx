import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, ShoppingBag } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-balance">Sistema de Gerenciamento de Produtos</h1>
          <p className="text-muted-foreground text-lg text-balance">
            Gerencie seus produtos e visualize o catálogo completo
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Package className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Gerenciar Produtos</CardTitle>
              </div>
              <CardDescription>Adicione, edite e remova produtos do seu inventário</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/admin">
                <Button className="w-full">Acessar CRUD</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <ShoppingBag className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Catálogo de Produtos</CardTitle>
              </div>
              <CardDescription>Visualize e pesquise todos os produtos disponíveis</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/catalog">
                <Button className="w-full" variant="secondary">
                  Ver Catálogo
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
