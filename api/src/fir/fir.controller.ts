import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { FirService } from './fir.service';
import { CreateFirDto } from './dto/create-fir.dto';
import { UpdateFirDto } from './dto/update-fir.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/enums/user-role.enum';

@ApiTags('fir')
@Controller('fir')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class FirController {
  constructor(private readonly firService: FirService) {}

  @Post()
  @Roles(UserRole.CITIZEN, UserRole.POLICE, UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a new FIR' })
  @ApiResponse({ status: 201, description: 'FIR created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  create(@Body() createFirDto: CreateFirDto, @Req() req) {
    return this.firService.create(createFirDto, req.user.id);
  }

  @Get()
  @Roles(UserRole.CITIZEN, UserRole.POLICE, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get all FIRs (role-based access)' })
  @ApiResponse({ status: 200, description: 'List of FIRs' })
  findAll(@Req() req) {
    return this.firService.findAll(
      req.user.role,
      req.user.id,
      req.user.psCode,
    );
  }

  @Get('search')
  @Roles(UserRole.CITIZEN, UserRole.POLICE, UserRole.ADMIN)
  @ApiOperation({ summary: 'Search FIRs' })
  @ApiResponse({ status: 200, description: 'Search results' })
  search(@Query('q') query: string, @Req() req) {
    return this.firService.searchFirs(
      query,
      req.user.role,
      req.user.id,
      req.user.psCode,
    );
  }

  @Get('stats')
  @Roles(UserRole.POLICE, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get FIR statistics' })
  @ApiResponse({ status: 200, description: 'FIR statistics' })
  getStats(@Req() req) {
    return this.firService.getStats(req.user.psCode);
  }

  @Get(':id')
  @Roles(UserRole.CITIZEN, UserRole.POLICE, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get FIR by ID' })
  @ApiResponse({ status: 200, description: 'FIR found' })
  @ApiResponse({ status: 404, description: 'FIR not found' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  findOne(@Param('id') id: string, @Req() req) {
    return this.firService.findOne(
      id,
      req.user.role,
      req.user.id,
      req.user.psCode,
    );
  }

  @Get('number/:firNo')
  @Roles(UserRole.CITIZEN, UserRole.POLICE, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get FIR by FIR number' })
  @ApiResponse({ status: 200, description: 'FIR found' })
  @ApiResponse({ status: 404, description: 'FIR not found' })
  findByFirNo(@Param('firNo') firNo: string) {
    return this.firService.findByFirNo(firNo);
  }

  @Patch(':id')
  @Roles(UserRole.POLICE, UserRole.ADMIN)
  @ApiOperation({ summary: 'Update FIR' })
  @ApiResponse({ status: 200, description: 'FIR updated' })
  @ApiResponse({ status: 404, description: 'FIR not found' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  update(@Param('id') id: string, @Body() updateFirDto: UpdateFirDto, @Req() req) {
    return this.firService.update(
      id,
      updateFirDto,
      req.user.role,
      req.user.id,
      req.user.psCode,
    );
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete FIR' })
  @ApiResponse({ status: 200, description: 'FIR deleted' })
  @ApiResponse({ status: 404, description: 'FIR not found' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  remove(@Param('id') id: string, @Req() req) {
    return this.firService.remove(
      id,
      req.user.role,
      req.user.id,
      req.user.psCode,
    );
  }
}
