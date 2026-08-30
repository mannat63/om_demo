import { useState, useMemo, useRef, useEffect } from 'react'
import { useDemo, DEMO_IDENTITY } from '@/context/DemoContext'
import { useStore, getTeachers, getStudents, getParent, getTeacher, sendMessage } from '@/lib/dataStore'
import { Page, PageHeader } from '@/components/shared/Page'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ShieldCheck, Send, MessageSquare } from 'lucide-react'
import { Avatar } from '@/components/shared/Avatar'

export function Messages() {
  const { view } = useDemo()
  const myUserId = DEMO_IDENTITY[view]
  
  const [activeContactId, setActiveContactId] = useState(null)
  const [inputText, setInputText] = useState('')
  const messagesEndRef = useRef(null)
  
  // Real-time messages for the current user
  const dbMessages = useStore(db => db.messages)
  const allMessages = useMemo(() => {
    return dbMessages.filter(m => m.senderId === myUserId || m.receiverId === myUserId)
  }, [dbMessages, myUserId])

  // Compute contact list based on view
  const contacts = useMemo(() => {
    if (view === 'teacher') {
      const students = getStudents()
      const teacher = getTeacher(myUserId)
      // Show parents of students in their classes
      const myStudents = students.filter(s => teacher?.classes?.includes(s.batch))
      
      // Deduplicate parents (since one parent might have two kids in the class)
      const parentMap = {}
      myStudents.forEach(s => {
        if (!parentMap[s.parent_id]) {
          const parent = getParent(s.parent_id)
          if (parent) {
             parentMap[s.parent_id] = { 
               id: parent.id, 
               name: parent.name, 
               subtitle: `Parent of ${s.name}`, 
               avatar: parent.photo_url 
             }
          }
        } else {
          parentMap[s.parent_id].subtitle += `, ${s.name}`
        }
      })
      return Object.values(parentMap)
    } else {
      // Parents and Students see Teachers
      return getTeachers().map(t => ({ 
        id: t.id, 
        name: t.name, 
        subtitle: t.subject, 
        avatar: t.photo_url 
      }))
    }
  }, [view, myUserId])

  // Select first contact by default if none selected
  useEffect(() => {
    if (!activeContactId && contacts.length > 0) {
      // Prefer someone with history
      const hasHistory = contacts.find(c => allMessages.some(m => m.senderId === c.id || m.receiverId === c.id))
      setActiveContactId(hasHistory ? hasHistory.id : contacts[0].id)
    }
  }, [contacts, activeContactId, allMessages])

  // Filter messages for the active conversation
  const conversation = useMemo(() => {
    if (!activeContactId) return []
    return allMessages.filter(m => m.senderId === activeContactId || m.receiverId === activeContactId)
                      .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
  }, [allMessages, activeContactId])

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [conversation])

  const handleSend = (e) => {
    e.preventDefault()
    if (!inputText.trim() || !activeContactId) return
    sendMessage(myUserId, activeContactId, inputText.trim())
    setInputText('')
  }

  const activeContact = contacts.find(c => c.id === activeContactId)

  return (
    <Page fullHeight>
      <PageHeader 
        title="Messages" 
        subtitle="1-on-1 direct communication" 
      />

      <Card className="flex h-[600px] max-h-[70vh] overflow-hidden">
        {/* Left Pane: Contact List */}
        <div className="w-1/3 border-r border-accent-soft flex flex-col bg-surface-2/30">
          <div className="p-4 border-b border-accent-soft bg-surface-2 font-semibold flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-accent" /> Contacts
          </div>
          <div className="overflow-y-auto flex-1">
            {contacts.map(contact => (
              <button
                key={contact.id}
                onClick={() => setActiveContactId(contact.id)}
                className={`w-full p-4 flex items-center gap-3 text-left transition-colors border-b border-accent-soft/30 hover:bg-accent-soft/50 ${activeContactId === contact.id ? 'bg-accent-soft/50 border-l-4 border-l-accent' : ''}`}
              >
                <Avatar name={contact.name} url={contact.avatar} size="sm" />
                <div className="overflow-hidden">
                  <p className="font-medium text-sm text-content truncate">{contact.name}</p>
                  <p className="text-xs text-muted truncate">{contact.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Pane: Chat Window */}
        <div className="flex-1 flex flex-col bg-surface">
          {activeContact ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-accent-soft flex items-center justify-between bg-surface-2/50">
                <div className="flex items-center gap-3">
                  <Avatar name={activeContact.name} url={activeContact.avatar} />
                  <div>
                    <h3 className="font-semibold text-content">{activeContact.name}</h3>
                    <p className="text-xs text-muted">{activeContact.subtitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-600 rounded-full text-xs font-medium">
                  <ShieldCheck className="h-3.5 w-3.5" /> End-to-End Encrypted
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {conversation.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-muted opacity-50">
                    <MessageSquare className="h-10 w-10 mb-2" />
                    <p>Start a secure conversation with {activeContact.name}</p>
                  </div>
                ) : (
                  conversation.map(msg => {
                    const isMine = msg.senderId === myUserId
                    return (
                      <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl ${isMine ? 'bg-brand-500 text-white rounded-br-none' : 'bg-surface-2 text-content rounded-bl-none border border-accent-soft'}`}>
                          <p className="text-sm">{msg.content}</p>
                          <p className={`text-[10px] mt-1 text-right ${isMine ? 'text-brand-100' : 'text-muted'}`}>
                            {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </p>
                        </div>
                      </div>
                    )
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-accent-soft bg-surface-2/30">
                <form onSubmit={handleSend} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={inputText}
                    onChange={e => setInputText(e.target.value)}
                    placeholder="Type a secure message..."
                    className="flex-1 bg-surface border border-accent rounded-full px-4 py-2.5 text-sm outline-none focus:border-brand-500 transition-colors"
                  />
                  <Button type="submit" disabled={!inputText.trim()} className="rounded-full h-10 w-10 p-0 flex items-center justify-center">
                    <Send className="h-4 w-4 ml-0.5" />
                  </Button>
                </form>
              </div>
            </>
          ) : (
            <div className="h-full flex items-center justify-center text-muted">
              Select a contact to start chatting
            </div>
          )}
        </div>
      </Card>
    </Page>
  )
}
