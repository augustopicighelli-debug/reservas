"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ResourceCard } from "@/components/resource-card";
import { ReviewCard } from "@/components/review-card";
import { Resource, Review, Tenant } from "@/data/types";

export function TenantTabs({
  tenant,
  resources,
  reviews,
}: {
  tenant: Tenant;
  resources: Resource[];
  reviews: Review[];
}) {
  const daysOrder = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"];

  return (
    <Tabs defaultValue="servicios" className="w-full">
      <TabsList className="w-full justify-start bg-transparent border-b border-gray-200 rounded-none p-0 h-auto">
        <TabsTrigger
          value="servicios"
          className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none px-4 py-3"
        >
          Servicios
        </TabsTrigger>
        <TabsTrigger
          value="resenas"
          className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none px-4 py-3"
        >
          Resenas
        </TabsTrigger>
        <TabsTrigger
          value="info"
          className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none px-4 py-3"
        >
          Info
        </TabsTrigger>
      </TabsList>

      <TabsContent value="servicios" className="mt-6">
        <div className="flex flex-col gap-3">
          {resources.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              tenantSlug={tenant.slug}
            />
          ))}
        </div>
      </TabsContent>

      <TabsContent value="resenas" className="mt-6">
        <div className="flex flex-col gap-3">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </TabsContent>

      <TabsContent value="info" className="mt-6">
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Sobre nosotros</h3>
            <p className="text-gray-600">{tenant.descripcion}</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Horarios</h3>
            <div className="space-y-1">
              {daysOrder.map((day) => (
                <div key={day} className="flex justify-between text-sm">
                  <span className="text-gray-600 capitalize">{day}</span>
                  <span className="text-gray-900">
                    {tenant.horarios[day] ?? "Cerrado"}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Contacto</h3>
            <p className="text-sm text-gray-600">{tenant.telefono}</p>
            <p className="text-sm text-gray-600">{tenant.direccion}</p>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}
