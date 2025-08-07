"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "ui";
import { BdHospitalDto } from "@/types";

interface UsersProps {
  data: BdHospitalDto;
}

const HospitalCard = ({ data }: UsersProps) => {
  return (
    <Card key={data.id}>
      <CardContent className="mt-2 flex items-start gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage alt="@shadcn" />
          <AvatarFallback>{data.name.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="space-y-2">
          <h2 className="text-xl font-bold">{data.name}</h2>
          <p className="text-gray-500 dark:text-gray-400">{data.description}</p>
          <Badge
            style={{
              color:
                data.consent === "Consent Obtained"
                  ? "green"
                  : data.consent === "Consent Not Obtained"
                    ? "red"
                    : "orange",
              backgroundColor:
                data.consent === "Consent Obtained"
                  ? "lightgreen"
                  : data.consent === "Consent Not Obtained"
                    ? "lightcoral"
                    : "lightyellow",
            }}
            variant="outline"
          >
            {data.consent}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export default HospitalCard;
