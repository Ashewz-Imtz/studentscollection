import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { instructionLog } from '@/lib/data';
import { cn } from '@/lib/utils';

export function InstructionLog() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Instruction Log</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Action</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {instructionLog.map((log, index) => (
              <TableRow key={index}>
                <TableCell>
                  <div className="font-medium">{log.action}</div>
                  <div className="text-sm text-muted-foreground">
                    {log.timestamp}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    className={cn({
                      'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300':
                        log.status === 'Success',
                      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300':
                        log.status === 'Pending',
                      'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300':
                        log.status === 'Failed',
                    })}
                  >
                    {log.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
