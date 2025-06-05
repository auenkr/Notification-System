import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '@/config';
import dbClient from '@/client/db';
import { apiTokenTable } from '@/db/schema';

interface JwtPayloadType {
  id: number;
}

export async function POST(req: NextRequest) {
  const { name, userId } = await req.json();
  const session = await getServerSession();
  if (!session?.user || !userId) {
    return NextResponse.json({
      msg: "Invalid request",
      error: "Unauthorized or Bad Request Body"
    }, {
      status: 400
    })
  }

  const jwtPayload: JwtPayloadType = {
    id: Number(userId)
  }

  const token = jwt.sign(jwtPayload, JWT_SECRET, { expiresIn: '100d' });

  const result = await dbClient.insert(apiTokenTable).values({
    name,
    userId: Number(userId),
    token
  }).returning();


  return NextResponse.json({ msg: "Token generated successfully", data: result[0] });
}
